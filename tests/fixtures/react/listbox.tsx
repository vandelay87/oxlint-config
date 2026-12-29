export const Suggestions = ({ tags }: { tags: string[] }) => (
  <ul role="listbox" aria-label="Suggestions">
    {tags.map((tag) => (
      <li key={tag} role="option" aria-selected={false}>
        {tag}
      </li>
    ))}
  </ul>
);
