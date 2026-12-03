export default function FlagMark({ small = false }) {
  return <span className={`flag-mark ${small ? 'flag-mark-small' : ''}`}><img src="/flag.svg" alt="Amerika Birleşik Devletleri bayrağı" /></span>;
}
