'use client';

/**
 * ToolViewClient.tsx — 唯一持有用户输入/文件的 'use client' 客户端组件。
 *
 * - import ../core.ts 驱动全部编解码（文本 encode/decode、批量 process、
 *   文件 readAsBase64/base64ToDownload/checkSizeLimit）。
 * - 所有计算在浏览器本地内存完成，零上传、零网络。
 * - UI 按 DESIGN.md 重构：
 *   文本主工作台 = 深色产品面板（panel）内的代码窗口（含设置栏、行内复制）；
 *   批量 = 奶油卡片 + 深色代码输出；文件 = 画布描边卡片 + 拖拽区；
 *   说明 = 三栏 feature card；关联工具 = connector tile。
 * - 无任何 fetch / XMLHttpRequest / axios / Server Action / 数据接收 API route。
 */

import { useRef, useState, type ReactNode } from 'react';
import {
  WandSparkles,
  Copy,
  Check,
  Download,
  ShieldAlert,
  HardDrive,
  Languages,
  type LucideIcon,
} from 'lucide-react';
import {
  encode,
  decode,
  process as processBatch,
  readAsBase64,
  base64ToDownload,
  checkSizeLimit,
} from '../core.ts';
import { Button } from './ui/Button';
import { Textarea } from './ui/Textarea';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from './ui/Select';
import { Switch } from './ui/Switch';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { StatusLine, type StatusType } from './StatusLine';
import { Dropzone } from './Dropzone';
import { RelatedTools } from './RelatedTools';
import { t } from '../i18n/t';
import type { Dict } from '../i18n/dictionaries/en';

type Charset = 'utf-8' | 'gbk' | 'ascii';
type Status = { msg: string; type: StatusType };

const STATUS_EMPTY: Status = { msg: '', type: '' };

function charsetLabel(dict: Dict, charset: Charset): string {
  if (charset === 'utf-8') return dict.charset.utf8;
  if (charset === 'gbk') return dict.charset.gbk;
  return dict.charset.ascii;
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // clipboard API 不可用时回退到 execCommand
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

/** feature-card 语汇：奶油面 + 圆形图标座 + 18px/500 标题。 */
function FeatureCard({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <article className="flex h-full flex-col rounded-lg bg-surface-card p-6 md:p-8">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-canvas text-primary">
        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <h3 className="mt-5 text-lg font-medium leading-snug text-ink">
        {title}
      </h3>
      <div className="mt-2.5 text-sm leading-relaxed text-body">{children}</div>
    </article>
  );
}

export default function ToolViewClient({ dict }: { dict: Dict }) {
  const [charset, setCharset] = useState<Charset>('utf-8');
  const [urlSafe, setUrlSafe] = useState(false);

  // 文本双区
  const [textInput, setTextInput] = useState('');
  const [textOutput, setTextOutput] = useState('');
  const [textStatus, setTextStatus] = useState<Status>(STATUS_EMPTY);

  // 批量
  const [batchInput, setBatchInput] = useState('');
  const [batchOutput, setBatchOutput] = useState('');
  const [batchStatus, setBatchStatus] = useState<Status>(STATUS_EMPTY);

  // 文件
  const [fileStatus, setFileStatus] = useState<Status>(STATUS_EMPTY);
  const [fileResult, setFileResult] = useState<{
    dataUrl: string;
    mime: string;
    name: string;
  } | null>(null);
  const [fileReady, setFileReady] = useState(false);
  const [fileBusy, setFileBusy] = useState(false);
  const [pickedFile, setPickedFile] = useState<File | null>(null);
  const [fileMode, setFileMode] = useState<'base64' | 'datauri'>('base64');
  // 复制二态反馈（Text / 文件输出，~1.5s 自动恢复）
  const [textCopied, setTextCopied] = useState(false);
  const [fileCopied, setFileCopied] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const batchInputRef = useRef<HTMLTextAreaElement>(null);

  const opts = { urlSafe };

  /* ---------------- 文本 ---------------- */
  function doEncode() {
    const res = encode(textInput, charset, opts);
    if (res.ok) {
      setTextOutput(res.value);
      setTextStatus({
        msg: t(dict, 'textStatus.encodeSuccess', {
          charset: charsetLabel(dict, charset),
          extra: urlSafe ? ' · URL-safe' : '',
        }),
        type: 'success',
      });
    } else {
      setTextOutput('');
      setTextStatus({ msg: res.error ?? '', type: 'danger' });
    }
  }

  function doDecode() {
    const res = decode(textInput, charset, opts);
    if (res.ok) {
      setTextOutput(res.value);
      setTextStatus({
        msg: t(dict, 'textStatus.decodeSuccess', {
          charset: charsetLabel(dict, charset),
        }),
        type: 'success',
      });
    } else {
      setTextOutput('');
      setTextStatus({ msg: res.error ?? '', type: 'danger' });
    }
  }

  async function onTextCopy() {
    if (!textOutput) {
      setTextStatus({ msg: dict.textStatus.nothingToCopy, type: 'danger' });
      return;
    }
    const ok = await copyText(textOutput);
    if (ok) {
      setTextCopied(true);
      window.setTimeout(() => setTextCopied(false), 1500);
      setTextStatus({ msg: dict.textStatus.copied, type: 'success' });
    } else {
      setTextStatus({ msg: dict.textStatus.copyFailed, type: 'danger' });
    }
  }

  /* ---------------- 批量 ---------------- */
  function runBatch(dir: 'encode' | 'decode') {
    const res = processBatch(batchInput, dir, charset, opts);
    setBatchOutput(res.lines.join('\n'));
    if (res.ok) {
      setBatchStatus({
        msg: t(dict, 'batchStatus.done', {
          dir:
            dir === 'encode'
              ? dict.batchStatus.encodeDir
              : dict.batchStatus.decodeDir,
          count: res.lines.length,
        }),
        type: 'success',
      });
    } else {
      const detail = (res.errors ?? [])
        .map((e) => t(dict, 'batchStatus.lineError', { line: e.line, msg: e.msg }))
        .join(dict.batchStatus.failSeparator);
      setBatchStatus({
        msg: t(dict, 'batchStatus.failed', {
          count: res.errors?.length ?? 0,
          detail,
        }),
        type: 'danger',
      });
    }
  }

  /* ---------------- 文件 ---------------- */
  function onFileChange(file: File | undefined) {
    setPickedFile(file ?? null);
    if (!file) {
      setFileReady(false);
      setFileResult(null);
      setFileBusy(false);
      setFileStatus(STATUS_EMPTY);
      return;
    }
    // 选择即做超限拦截预检（对应 ADR-0002：以源文件 size 判定）
    const limitRes = checkSizeLimit(file);
    if (!limitRes.ok) {
      setFileReady(false);
      setFileResult(null);
      setFileStatus({ msg: limitRes.error ?? '', type: 'danger' });
    } else {
      setFileReady(true);
      setFileStatus({
        msg: t(dict, 'file.selected', {
          name: file.name,
          size: (file.size / 1024).toFixed(1),
        }),
        type: 'success',
      });
    }
  }

  async function onFileEncode() {
    const file = pickedFile ?? fileInputRef.current?.files?.[0];
    if (!file || fileBusy) return;
    const limitRes = checkSizeLimit(file);
    if (!limitRes.ok) {
      setFileResult(null);
      setFileStatus({ msg: limitRes.error ?? '', type: 'danger' });
      return;
    }
    setFileBusy(true);
    setFileStatus({ msg: dict.file.converting, type: '' });
    try {
      const res = await readAsBase64(file);
      if (!res.ok) {
        setFileResult(null);
        setFileStatus({ msg: res.error ?? '', type: 'danger' });
        return;
      }
      setFileResult({
        dataUrl: res.value,
        mime: file.type || 'application/octet-stream',
        name: file.name,
      });
      setFileStatus({
        msg: t(dict, 'file.converted', {
          size: (file.size / 1024).toFixed(1),
        }),
        type: 'success',
      });
    } finally {
      setFileBusy(false);
    }
  }

  async function onFileCopy() {
    if (!fileResult) return;
    const value =
      fileMode === 'datauri'
        ? fileResult.dataUrl
        : fileResult.dataUrl.slice(fileResult.dataUrl.indexOf(',') + 1);
    const ok = await copyText(value);
    if (ok) {
      setFileStatus({ msg: dict.file.copied, type: 'success' });
      setFileCopied(true);
      window.setTimeout(() => setFileCopied(false), 1500);
    } else {
      setFileStatus({ msg: dict.file.copyFailed, type: 'danger' });
    }
  }

  function onFileDownload() {
    if (!fileResult) return;
    const res = base64ToDownload(fileResult.dataUrl, {
      mime: fileResult.mime,
      name: fileResult.name,
    });
    if (!res.ok) {
      setFileStatus({ msg: res.error ?? '', type: 'danger' });
      return;
    }
    if (res.url) {
      const a = document.createElement('a');
      a.href = res.url;
      a.download = res.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setFileStatus({
        msg: t(dict, 'file.downloadTriggered', { name: res.name }),
        type: 'success',
      });
    } else {
      setFileStatus({ msg: dict.file.blobNotSupported, type: 'danger' });
    }
  }

  /* 键盘快捷：Ctrl/Cmd+Enter 触发编码 */
  function onKeyDown(e: React.KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      const active = document.activeElement;
      if (active === textInputRef.current) {
        e.preventDefault();
        doEncode();
      } else if (active === batchInputRef.current) {
        e.preventDefault();
        runBatch('encode');
      }
    }
  }

  return (
    <div className="space-y-8 md:space-y-10">
      {/* ---------- 文本主工作台：深色代码窗口 ---------- */}
      <section
        aria-labelledby="text-tool-title"
        className="overflow-hidden rounded-lg border border-on-dark/10 bg-panel text-on-dark"
      >
        <div className="flex flex-col gap-4 border-b border-on-dark/10 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-8">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-on-dark/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-primary/80" />
            </span>
            <h2
              id="text-tool-title"
              className="font-display text-[22px] font-normal leading-tight tracking-[-0.01em] text-on-dark md:text-2xl"
            >
              {dict.text.sectionTitle}
            </h2>
          </div>

          {/* 全局设置：字符集 + URL-safe（深色面板内的控件） */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-on-dark-soft lg:inline">
              {dict.settings.sectionTitle}
            </span>
            <div className="flex items-center gap-2">
              <label
                htmlFor="charset"
                className="text-[13px] font-medium text-on-dark-soft"
              >
                {dict.settings.charsetLabel}
              </label>
              <Select
                value={charset}
                onValueChange={(v) => setCharset(v as Charset)}
              >
                <SelectTrigger
                  id="charset"
                  aria-label={dict.settings.charsetAria}
                  title={charsetLabel(dict, charset)}
                  className="h-9 w-[190px] min-w-0 border-on-dark/15 bg-panel-elevated text-[13px] text-on-dark"
                >
                  <span className="min-w-0 flex-1 truncate text-left">
                    {charsetLabel(dict, charset)}
                  </span>
                </SelectTrigger>
                <SelectContent className="border-on-dark/10 bg-panel-elevated text-on-dark">
                  <SelectItem
                    value="utf-8"
                    className="focus:bg-on-dark/10 focus:text-on-dark"
                  >
                    {dict.charset.utf8}
                  </SelectItem>
                  <SelectItem
                    value="gbk"
                    className="focus:bg-on-dark/10 focus:text-on-dark"
                  >
                    {dict.charset.gbk}
                  </SelectItem>
                  <SelectItem
                    value="ascii"
                    className="focus:bg-on-dark/10 focus:text-on-dark"
                  >
                    {dict.charset.ascii}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2.5">
              <Switch
                id="url-safe"
                checked={urlSafe}
                onCheckedChange={setUrlSafe}
                aria-label={dict.settings.urlSafeAria}
                className="data-[state=unchecked]:bg-on-dark/20"
              />
              <label
                htmlFor="url-safe"
                className="text-[13px] font-medium text-on-dark-soft"
                title={dict.settings.urlSafeLabel}
              >
                {dict.settings.urlSafeAria}
              </label>
            </div>
          </div>
        </div>

        <div className="px-6 py-6 md:px-8 md:py-8">
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {/* 输入 */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <label
                  htmlFor="input-text"
                  className="text-[13px] font-medium text-on-dark-soft"
                >
                  {dict.text.inputLabel}
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-[11px] tabular-nums text-on-dark-soft"
                    aria-live="polite"
                  >
                    {t(dict, 'text.charsAndBytes', {
                      chars: [...textInput].length,
                      bytes: new TextEncoder().encode(textInput).length,
                    })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTextInput(dict.text.sampleText)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-primary underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-primary/25"
                  >
                    <WandSparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    {dict.text.sampleBtn}
                  </button>
                </div>
              </div>
              <Textarea
                ref={textInputRef}
                id="input-text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={8}
                spellCheck={false}
                aria-keyshortcuts="Ctrl+Enter"
                placeholder={dict.text.inputPlaceholder}
                className="min-h-[220px] border-on-dark/10 bg-panel-soft font-mono text-sm leading-6 text-on-dark placeholder:text-on-dark-soft/60"
              />
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button onClick={doEncode}>{dict.text.encodeBtn}</Button>
                <Button variant="secondaryDark" onClick={doDecode}>
                  {dict.text.decodeBtn}
                </Button>
                <Button
                  variant="ghostDark"
                  onClick={() => {
                    setTextInput('');
                    setTextOutput('');
                    setTextStatus(STATUS_EMPTY);
                  }}
                >
                  {dict.text.clearBtn}
                </Button>
              </div>
            </div>

            {/* 输出 */}
            <div className="flex min-w-0 flex-col">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label
                  htmlFor="output-text"
                  className="text-[13px] font-medium text-on-dark-soft"
                >
                  {dict.text.outputLabel}
                </label>
                <Button
                  variant="ghostDark"
                  size="icon"
                  aria-label={dict.text.copyBtn}
                  title={dict.text.copyBtn}
                  onClick={onTextCopy}
                  className="text-on-dark-soft"
                >
                  {textCopied ? (
                    <Check
                      className="h-4 w-4 text-success-on-dark"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
              <Textarea
                id="output-text"
                value={textOutput}
                readOnly
                rows={8}
                spellCheck={false}
                placeholder={dict.text.outputPlaceholder}
                className="min-h-[220px] border-on-dark/10 bg-panel-soft font-mono text-sm leading-6 text-on-dark placeholder:text-on-dark-soft/50"
              />
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button
                  variant="secondaryDark"
                  onClick={() => {
                    const tmp = textInput;
                    setTextInput(textOutput);
                    setTextOutput(tmp);
                  }}
                >
                  {dict.text.swapBtn}
                </Button>
              </div>
            </div>
          </div>
          <StatusLine
            onDark
            type={textStatus.type}
            message={textStatus.msg}
          />
        </div>
      </section>

      {/* ---------- 批量逐行：奶油卡片 + 深色输出 ---------- */}
      <Card>
        <CardHeader>
          <CardTitle>{dict.batch.sectionTitle}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <div className="flex min-w-0 flex-col">
              <label
                htmlFor="batch-input"
                className="mb-2 text-[13px] font-medium text-muted-foreground"
              >
                {dict.batch.inputLabel}
              </label>
              <Textarea
                ref={batchInputRef}
                id="batch-input"
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
                onKeyDown={onKeyDown}
                rows={6}
                spellCheck={false}
                aria-keyshortcuts="Ctrl+Enter"
                placeholder={dict.batch.inputPlaceholder}
                className="min-h-[168px] font-mono"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <label
                htmlFor="batch-output"
                className="mb-2 text-[13px] font-medium text-muted-foreground"
              >
                {dict.batch.outputLabel}
              </label>
              <Textarea
                id="batch-output"
                value={batchOutput}
                readOnly
                rows={6}
                spellCheck={false}
                placeholder={dict.batch.outputPlaceholder}
                className="min-h-[168px] border-on-dark/10 bg-panel font-mono text-on-dark placeholder:text-on-dark-soft/60"
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button onClick={() => runBatch('encode')}>
              {dict.batch.encodeBtn}
            </Button>
            <Button variant="outline" onClick={() => runBatch('decode')}>
              {dict.batch.decodeBtn}
            </Button>
          </div>
          <StatusLine type={batchStatus.type} message={batchStatus.msg} />
        </CardContent>
      </Card>

      {/* ---------- 文件：画布描边卡片 ---------- */}
      <Card variant="outline">
        <CardHeader>
          <CardTitle>{dict.file.sectionTitle}</CardTitle>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {dict.file.sectionDesc}
          </p>
        </CardHeader>
        <CardContent aria-busy={fileBusy}>
          <Dropzone
            title={dict.file.dropzone.title}
            hint={dict.file.dropzone.hint}
            fileName={pickedFile ? pickedFile.name : null}
            disabled={fileBusy}
            inputRef={fileInputRef}
            onFile={onFileChange}
          />
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Button
              onClick={onFileEncode}
              disabled={!fileReady || fileBusy}
              aria-busy={fileBusy}
            >
              {fileBusy && (
                <span
                  className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                  aria-hidden="true"
                />
              )}
              {dict.file.convertBtn}
            </Button>
          </div>
          <StatusLine type={fileStatus.type} message={fileStatus.msg} />

          {fileResult && (
            <div className="mt-6 border-t border-hairline pt-6">
              {/* Base64 / Data URI 分段切换（category-tab 语汇） */}
              <div
                className="flex flex-wrap items-center gap-2"
                role="group"
                aria-label={dict.file.outputLabel}
              >
                <Button
                  size="sm"
                  variant={fileMode === 'base64' ? 'tabActive' : 'tab'}
                  aria-pressed={fileMode === 'base64'}
                  onClick={() => setFileMode('base64')}
                >
                  {dict.file.outputFormat.base64}
                </Button>
                <Button
                  size="sm"
                  variant={fileMode === 'datauri' ? 'tabActive' : 'tab'}
                  aria-pressed={fileMode === 'datauri'}
                  onClick={() => setFileMode('datauri')}
                >
                  {dict.file.outputFormat.dataUri}
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2">
                <label
                  htmlFor="file-output"
                  className="text-[13px] font-medium text-muted-foreground"
                >
                  {dict.file.outputLabel}
                </label>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={dict.file.copyBtn}
                  title={dict.file.copyBtn}
                  onClick={onFileCopy}
                  className="text-muted-foreground"
                >
                  {fileCopied ? (
                    <Check className="h-4 w-4 text-success" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </Button>
              </div>
              <Textarea
                id="file-output"
                value={
                  fileMode === 'datauri'
                    ? fileResult.dataUrl
                    : fileResult.dataUrl.slice(
                        fileResult.dataUrl.indexOf(',') + 1
                      )
                }
                readOnly
                rows={5}
                spellCheck={false}
                className="mt-2 min-h-[140px] border-on-dark/10 bg-panel font-mono text-on-dark"
              />
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button variant="outline" onClick={onFileDownload}>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {dict.file.downloadBtn}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* ---------- 使用说明与隐私：三栏 feature cards ---------- */}
      <section aria-labelledby="docs-title" className="pt-2 md:pt-4">
        <h2
          id="docs-title"
          className="font-display text-display-sm text-ink"
        >
          {dict.docs.sectionTitle}
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3 md:gap-5">
          <FeatureCard
            icon={ShieldAlert}
            title={dict.docs.notEncryptionTitle}
          >
            <p>{dict.docs.notEncryptionBody}</p>
          </FeatureCard>
          <FeatureCard icon={HardDrive} title={dict.docs.localFirstTitle}>
            <p>{dict.docs.localFirstBody}</p>
          </FeatureCard>
          <FeatureCard icon={Languages} title={dict.docs.charsetTitle}>
            <ul className="space-y-3">
              <li>
                <span className="font-medium text-ink">{dict.charset.utf8}</span>{' '}
                <span className="text-muted-foreground">
                  — {dict.docs.utf8Desc}
                </span>
              </li>
              <li>
                <span className="font-medium text-ink">{dict.charset.gbk}</span>{' '}
                <span className="text-muted-foreground">
                  — {dict.docs.gbkDesc}
                </span>
              </li>
              <li>
                <span className="font-medium text-ink">{dict.charset.ascii}</span>{' '}
                <span className="text-muted-foreground">
                  — {dict.docs.asciiDesc}
                </span>
              </li>
            </ul>
          </FeatureCard>
        </div>
      </section>

      {/* ---------- 关联工具矩阵 ---------- */}
      <RelatedTools
        title={dict.relatedTools.title}
        comingSoon={dict.relatedTools.comingSoon}
        list={dict.relatedTools.list}
      />
    </div>
  );
}
