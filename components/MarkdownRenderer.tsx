import React from 'react';
import ReactMarkdown from 'react-markdown';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="markdown-body text-slate-300">
      <ReactMarkdown
        components={{
          h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-white mb-4 mt-2" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-xl font-semibold text-indigo-300 mb-3 mt-6" {...props} />,
          h3: ({node, ...props}) => <h3 className="text-lg font-medium text-indigo-200 mb-2 mt-4" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2" {...props} />,
          ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2" {...props} />,
          li: ({node, ...props}) => <li className="text-slate-300" {...props} />,
          p: ({node, ...props}) => <p className="mb-4 leading-relaxed text-slate-300" {...props} />,
          strong: ({node, ...props}) => <strong className="font-semibold text-white" {...props} />,
          blockquote: ({node, ...props}) => <blockquote className="border-l-4 border-indigo-500 pl-4 italic my-4 text-slate-400 bg-slate-800/50 py-2 pr-2 rounded-r" {...props} />,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
};
