import { Fragment } from 'react';

// Renders a " · " list with each item and its trailing dot on one line, so a wrap falls between
// items and never splits a name such as "React Native". The text content stays the same string.
export function Joined({ text }: { text: string }) {
  const items = text.split(' · ');
  // A plain sentence stays plain text: kept whole it would set the column's min-width and overflow.
  if (items.length < 2) return text;
  return items.map((item, i) => {
    const last = i === items.length - 1;
    return (
      <Fragment key={i}>
        <span className="whitespace-nowrap">{last ? item : `${item} ·`}</span>
        {last ? null : ' '}
      </Fragment>
    );
  });
}
