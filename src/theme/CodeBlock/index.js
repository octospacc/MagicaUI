import CodeBlock from '@theme-original/CodeBlock';

function collapse(html, length=80) {
  try {
    const doc = (new DOMParser()).parseFromString(html, 'text/html');
    doc.querySelectorAll('.collapse p').forEach(p => {
      const original = p.textContent.trim();
      if (original.length > length) {
        p.textContent = original.slice(0, length).trim() + '…';
      }
      p.parentElement.removeAttribute('class');
    });
    return doc.body.innerHTML;
  } catch (err) {
    console.error(err);
    return html;
  }
}

export default function CodeBlockWrapper(props) {
  const meta = props.metastring?.split(' ');
  const codeBlockProps = {
    ...props,
    ...(meta?.[0] === 'preview' ? { children: collapse(props.children) } : {})
  };

  return (
    <>
      {(() => {
        if (meta?.[0] === 'preview') {
          const [classes, style] = meta.slice(1).join(' ').split('#');
          return <div style={{ margin: '8px', ...JSON.parse(style || '{}') }} className={classes} dangerouslySetInnerHTML={{ __html: props.children }} />;
        }
      })()}
      <CodeBlock {...codeBlockProps} />
    </>
  );
}
