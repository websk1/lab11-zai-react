export default function SplitScreen({
  direction = 'horizontal',
  leftWidth = '40%',
  rightWidth = '60%',
  left,
  right,
}) {
  const isVertical = direction === 'vertical';

  return (
    <div
      className={`split-screen split-screen--${direction}`}
      style={
        isVertical
          ? { flexDirection: 'column' }
          : { flexDirection: 'row' }
      }
    >
      <div
        className="split-screen__pane split-screen__left"
        style={{ flex: isVertical ? '0 0 auto' : `0 0 ${leftWidth}` }}
      >
        {left}
      </div>
      <div
        className="split-screen__pane split-screen__right"
        style={{ flex: isVertical ? '1 1 auto' : `1 1 ${rightWidth}` }}
      >
        {right}
      </div>
    </div>
  );
}
