/**
 * dictionaries/en.ts — 英语字典，并导出 `Dict` 类型（三语共用同一结构）。
 *
 * 模板插值约定：值中的 `{var}` 由 `t(dict, path, vars)` 用 vars 替换。
 */
export interface Dict {
  site: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    suiteName: string;
    brandName: string;
    brandTagline: string;
  };
  nav: {
    homeAria: string;
    allTools: string;
  };
  langSwitcher: {
    label: string;
  };
  hero: {
    sectionAria: string;
    title: string;
    purpose: string;
    badge: string;
  };
  alerts: {
    secureTitle: string;
    secureDesc: string;
    notEncryptionTitle: string;
    notEncryptionDesc: string;
  };
  settings: {
    sectionTitle: string;
    charsetLabel: string;
    charsetAria: string;
    gbkOption: string;
    urlSafeAria: string;
    urlSafeLabel: string;
  };
  charset: {
    utf8: string;
    gbk: string;
    ascii: string;
  };
  text: {
    sectionTitle: string;
    inputLabel: string;
    outputLabel: string;
    inputPlaceholder: string;
    outputPlaceholder: string;
    encodeBtn: string;
    decodeBtn: string;
    clearBtn: string;
    copyBtn: string;
    swapBtn: string;
    sampleBtn: string;
    sampleText: string;
    charsAndBytes: string;
  };
  textStatus: {
    encodeSuccess: string;
    decodeSuccess: string;
    nothingToCopy: string;
    copied: string;
    copyFailed: string;
  };
  batch: {
    sectionTitle: string;
    inputLabel: string;
    outputLabel: string;
    inputPlaceholder: string;
    outputPlaceholder: string;
    encodeBtn: string;
    decodeBtn: string;
  };
  batchStatus: {
    encodeDir: string;
    decodeDir: string;
    done: string;
    lineError: string;
    failSeparator: string;
    failed: string;
  };
  file: {
    sectionTitle: string;
    sectionDesc: string;
    convertBtn: string;
    outputLabel: string;
    copyBtn: string;
    downloadBtn: string;
    selected: string;
    converting: string;
    converted: string;
    copied: string;
    copyFailed: string;
    downloadTriggered: string;
    blobNotSupported: string;
    dropzone: {
      title: string;
      hint: string;
    };
    outputFormat: {
      base64: string;
      dataUri: string;
    };
  };
  relatedTools: {
    title: string;
    comingSoon: string;
    list: {
      name: string;
      desc: string;
    }[];
  };
  docs: {
    sectionTitle: string;
    notEncryptionTitle: string;
    notEncryptionBody: string;
    localFirstTitle: string;
    localFirstBody: string;
    charsetTitle: string;
    utf8Desc: string;
    gbkDesc: string;
    asciiDesc: string;
  };
  aria: {
    copyText: string;
  };
  footer: {
    copyright: string;
    linksTitle: string;
    links: {
      faq: string;
      privacy: string;
    };
  };
  privacy: {
    title: string;
    metaDescription: string;
    heading: string;
    updated: string;
    intro: string;
    sections: {
      localStorageTitle: string;
      localStorageBody: string;
      noCollectionTitle: string;
      noCollectionBody: string;
      noCookiesTitle: string;
      noCookiesBody: string;
      adsTitle: string;
      adsBody: string;
      contactTitle: string;
      contactBody: string;
    };
  };
  faq: {
    title: string;
    metaDescription: string;
    heading: string;
    intro: string;
    questions: {
      q: string;
      a: string;
    }[];
    backToTool: string;
  };
  crossLinks: {
    faq: string;
    privacy: string;
  };
  theme: {
    auto: string;
    switchLight: string;
    switchDark: string;
  };
}

const dict: Dict = {
  site: {
    title: 'Base64 Online Tool — Local-First, Zero Upload, Free',
    description:
      'Local-first Base64 encode/decode tool: bidirectional (encode & decode on one page), Chinese without mojibake (UTF-8/GBK/GB18030), batch per-line, file support, URL-safe. All computation happens locally in your browser — zero upload, offline-capable, no login required, free.',
    ogTitle: 'Base64 Online Tool — Local-First, Zero Upload, Free',
    ogDescription:
      'Bidirectional, Chinese-friendly, batch, file and URL-safe Base64 encode/decode online tool. All computation runs locally in your browser with zero upload.',
    brandName: 'Base64 Toolbox',
    suiteName: 'DevToolbox',
    brandTagline: 'Local-first · Zero upload · Chinese-safe · Free, no login',
  },
  nav: {
    homeAria: 'Base64 Toolbox home',
    allTools: 'All Tools',
  },
  langSwitcher: {
    label: 'Change language',
  },
  hero: {
    sectionAria: 'Base64 online encode/decode tool',
    title: 'Base64 Online Encode/Decode Tool',
    badge: '100% Local · Zero Upload · Max 50MB',
    purpose:
      'Encode/decode text, batch lines, URL-safe and files up to 50MB — all in your browser, nothing is uploaded.',
  },
  alerts: {
    secureTitle: 'Your data never leaves this device',
    secureDesc:
      'All encoding and decoding happens in the browser local memory: zero upload, no network, works offline. Feel free to process sensitive configs, tokens and images.',
    notEncryptionTitle: 'Base64 is not encryption',
    notEncryptionDesc:
      'Base64 is only an encoding format with no confidentiality. Anyone can decode it. Do not use it to protect truly sensitive data.',
  },
  settings: {
    sectionTitle: 'Global Settings',
    charsetLabel: 'Charset',
    charsetAria: 'Charset',
    gbkOption: 'GBK / GB18030 (common for Chinese)',
    urlSafeAria: 'URL-safe',
    urlSafeLabel: 'URL-safe (Base64URL: `-`/`_`, no `=`)',
  },
  charset: {
    utf8: 'UTF-8',
    gbk: 'GBK / GB18030 (common for Chinese)',
    ascii: 'ASCII',
  },
  text: {
    sectionTitle: 'Text Encode/Decode',
    inputLabel: 'Original / content to decode',
    outputLabel: 'Output result',
    inputPlaceholder:
      'Type text to encode to Base64, or paste Base64 content to decode...',
    outputPlaceholder: 'The result will appear here...',
    encodeBtn: 'Encode to Base64',
    decodeBtn: 'Decode to text',
    clearBtn: 'Clear',
    copyBtn: 'Copy result',
    swapBtn: 'Swap (round-trip)',
    sampleBtn: 'Sample',
    sampleText: 'Hello, Base64!',
    charsAndBytes: '{chars} chars · {bytes} B',
  },
  textStatus: {
    encodeSuccess: 'Encoded successfully ({charset}{extra}).',
    decodeSuccess: 'Decoded successfully ({charset}).',
    nothingToCopy: 'There is nothing to copy.',
    copied: 'Copied to clipboard.',
    copyFailed: 'Copy failed, please select and copy manually.',
  },
  batch: {
    sectionTitle: 'Batch Per-Line',
    inputLabel: 'One item per line',
    outputLabel: 'One result per line',
    inputPlaceholder: 'First line\nSecond line\nThird line',
    outputPlaceholder: 'Results appear one per line...',
    encodeBtn: 'Batch encode',
    decodeBtn: 'Batch decode',
  },
  batchStatus: {
    encodeDir: 'encoding',
    decodeDir: 'decoding',
    done: 'Batch {dir} completed, {count} line(s).',
    lineError: 'Line {line}: {msg}',
    failSeparator: '; ',
    failed: '{count} line(s) failed: {detail}',
  },
  file: {
    sectionTitle: 'Encode file (image/document) to Base64',
    sectionDesc:
      'Files are converted to Base64 locally and never uploaded to any server. Single-file limit is 50MB; larger files are blocked automatically.',
    convertBtn: 'Convert to Base64',
    outputLabel: 'File Base64 data (Data URL)',
    copyBtn: 'Copy',
    downloadBtn: 'Download original file',
    selected: 'Selected: {name} ({size} KB).',
    converting: 'Reading file locally...',
    converted:
      'Converted in local memory (not uploaded). File size {size} KB.',
    copied: 'File Base64 data copied.',
    copyFailed: 'Copy failed, please select and copy manually.',
    downloadTriggered: 'Download triggered: {name}',
    blobNotSupported: 'This browser does not support Blob downloads.',
    dropzone: {
      title: 'Click to browse, or drag & drop a file',
      hint: 'Max 50MB · processed locally (zero upload)',
    },
    outputFormat: {
      base64: 'Base64',
      dataUri: 'Data URI',
    },
  },
  relatedTools: {
    title: 'Related Tools',
    comingSoon: 'Coming Soon',
    list: [
      {
        name: 'URL Encoder/Decoder',
        desc: 'Encode or decode URLs safely',
      },
      {
        name: 'JSON Formatter & Validator',
        desc: 'Pretty-print, validate and minify JSON',
      },
      {
        name: 'JWT Decoder',
        desc: 'Inspect JWT headers and payloads',
      },
      {
        name: 'SVG/WebP Optimizer',
        desc: 'Compress and optimize image files',
      },
    ],
  },
  docs: {
    sectionTitle: 'Usage & Privacy',
    notEncryptionTitle: 'Base64 is an encoding, not encryption',
    notEncryptionBody:
      'Base64 converts binary or text into printable characters for transport over networks and text protocols. It is fully reversible and provides no confidentiality. Use a proper encryption algorithm (e.g. AES) for data that must be kept secret.',
    localFirstTitle: 'Local-first, zero upload',
    localFirstBody:
      'All computation runs in your browser local memory. There is no backend server and no network request is sent. It works offline and requires no login, no payment and no installation.',
    charsetTitle: 'Charset',
    utf8Desc:
      'the modern general-purpose encoding that supports all scripts and emoji.',
    gbkDesc:
      'common in Chinese environments, covering common Han characters and the common GBK range. Rare characters outside the built-in table report an error instead of producing mojibake.',
    asciiDesc:
      '7-bit characters only; non-ASCII characters such as Chinese cannot be represented.',
  },
  aria: {
    copyText: 'Copy to clipboard',
  },
  footer: {
    copyright: '© {year} DevToolbox · {brand}',
    linksTitle: 'More',
    links: {
      faq: 'FAQ',
      privacy: 'Privacy Policy',
    },
  },
  privacy: {
    title: 'Privacy Policy — Base64 Toolbox',
    metaDescription:
      'The Base64 Toolbox runs entirely in your browser: local processing, zero data collection, no cookies or tracking, and no third-party advertising scripts.',
    heading: 'Privacy Policy',
    updated: 'This policy is descriptive of how the current site behaves. (⚠ Placeholder — precise date/entity to be confirmed by the requester.)',
    intro:
      'This privacy policy explains how the site’s maintenance team handles your data when you use the Base64 Toolbox. In short: we process everything locally on your device, and we do not collect anything.',
    sections: {
      localStorageTitle: 'Local processing',
      localStorageBody:
        'All encoding and decoding is computed in your browser’s local memory. The tool sends no request to any server, works offline, and no copy of your input, output or files ever leaves your device.',
      noCollectionTitle: 'Zero data collection',
      noCollectionBody:
        'We do not upload, store, log, or otherwise collect the text, files or configuration you process. There is no backend server behind this tool, so there is nothing for us to receive.',
      noCookiesTitle: 'No cookie tracking',
      noCookiesBody:
        'This tool sets no tracking cookies and uses no analytics or fingerprinting scripts. The only data your browser may keep is the standard appearance preference needed for the light/dark theme.',
      adsTitle: 'Advertising',
      adsBody:
        'The site currently shows no third-party advertising or analytics scripts. If third-party services are introduced in the future, this policy will be updated here.',
      contactTitle: 'Who publishes this policy',
      contactBody:
        'This policy is published by the maintainer of this site. (⚠ Placeholder — the specific legal entity or contact to be confirmed by the requester.)',
    },
  },
  faq: {
    title: 'FAQ — Base64 Toolbox',
    metaDescription:
      'Frequently asked questions about the Base64 Toolbox: does it upload data, how to avoid garbled Chinese, file size limits, whether Base64 is encryption, URL-safe Base64, batch mode, and whether registration is needed.',
    heading: 'Frequently Asked Questions',
    intro:
      'Answers to the most common questions about how this tool works. Everything here describes the tool’s actual, verifiable behavior.',
    questions: [
      {
        q: 'Does the tool upload my data?',
        a: 'No. All encoding and decoding happens in your browser’s local memory: zero upload, no server request, and it works fully offline. Your text and files never leave your device.',
      },
      {
        q: 'Will Chinese text get garbled?',
        a: 'Not if you pick the right charset. UTF-8 is the general-purpose default and covers Chinese well. In Chinese GBK environments choose GBK / GB18030, which covers common Han characters. Rare characters outside the built-in table produce a clear error instead of mojibake.',
      },
      {
        q: 'Can I fix Base64 text that has garbled Chinese?',
        a: 'Yes. Decode it using the GBK / GB18030 charset if the original was encoded from a GBK environment, or UTF-8 if it came from a UTF-8 environment. Re-decoding with the matching charset recovers the original characters.',
      },
      {
        q: 'What is the file size limit?',
        a: 'One file at a time, up to 50MB (about 52,428,800 bytes). Larger files are blocked automatically at selection. Files are read entirely locally.',
      },
      {
        q: 'Is Base64 encryption? Can I store passwords with it?',
        a: 'No. Base64 is a reversible encoding format with no confidentiality — anyone can decode it. Do not use it to protect secrets; use a proper encryption algorithm such as AES instead.',
      },
      {
        q: 'What is URL-safe Base64 (Base64URL)?',
        a: 'A variant that uses “-” and “_” instead of “+” and “/”, and omits “=” padding, so the output is safe in URLs and filenames. Toggle URL-safe in the tool to use it.',
      },
      {
        q: 'Can I encode or decode several items at once?',
        a: 'Yes. Use batch per-line mode: put one item per line, and the tool outputs the corresponding result for each line.',
      },
      {
        q: 'Do I need to register or pay?',
        a: 'No. The tool is free, requires no login or account, and needs no installation — just open the page.',
      },
    ],
    backToTool: 'Back to the tool',
  },
  crossLinks: {
    faq: 'See also: FAQ',
    privacy: 'See also: Privacy Policy',
  },
  theme: {
    auto: 'Theme: system',
    switchLight: 'Switch to light mode',
    switchDark: 'Switch to dark mode',
  },
};

export default dict;
