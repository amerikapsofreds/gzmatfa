export default function SourceList({ sources }) {
  return <div className="source-list">{sources.map(([name, note, url], i) => <a key={url} className="source-item" href={url} target="_blank" rel="noreferrer"><span className="source-number">0{i + 1}</span><span className="source-copy"><b>{name}</b><small>{note}</small></span><span className="source-arrow">↗</span></a>)}</div>;
}
