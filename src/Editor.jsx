import React, { useImperativeHandle, forwardRef, useRef, useState, useCallback } from 'react';

const Editor = forwardRef(({ className, onCodeChange }, ref) => {
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const [lineCount, setLineCount] = useState(1);

  const updateLineCount = useCallback((text) => {
    setLineCount(Math.max((text || '').split('\n').length, 1));
  }, []);

  useImperativeHandle(ref, () => ({
    getValue: () => textareaRef.current?.value ?? '',
    setValue: (v) => {
      if (textareaRef.current) {
        textareaRef.current.value = v ?? '';
        updateLineCount(v ?? '');
      }
    }
  }));

  const handleChange = (e) => {
    updateLineCount(e.target.value);
    onCodeChange?.(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const ta = textareaRef.current;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      ta.value = ta.value.substring(0, start) + '    ' + ta.value.substring(end);
      ta.selectionStart = ta.selectionEnd = start + 4;
      updateLineCount(ta.value);
      onCodeChange?.(ta.value);
    }
  };

  const handleScroll = () => {
    if (lineNumbersRef.current && textareaRef.current) {
      lineNumbersRef.current.scrollTop = textareaRef.current.scrollTop;
    }
  };

  return (
    <div className={`flex h-full overflow-hidden ${className || ''}`}>
      <div
        ref={lineNumbersRef}
        className="text-gray-500 text-right pr-3 pl-3 pt-4 font-mono text-sm select-none overflow-hidden flex-shrink-0"
        style={{ width: '52px', lineHeight: '1.5rem', backgroundColor: '#1a1a2e' }}
      >
        {Array.from({ length: lineCount }, (_, i) => (
          <div key={i + 1} className="leading-6">{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={textareaRef}
        className="flex-1 text-gray-100 font-mono p-4 resize-none focus:outline-none text-sm border-none"
        style={{ lineHeight: '1.5rem', tabSize: 4, backgroundColor: '#16213e' }}
        spellCheck="false"
        autoCapitalize="off"
        autoCorrect="off"
        defaultValue=""
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onScroll={handleScroll}
      />
    </div>
  );
});

Editor.displayName = 'Editor';
export default Editor;
