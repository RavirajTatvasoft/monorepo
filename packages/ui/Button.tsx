export const Button = ({
  text,
  onClick,
}: {
  text: string;
  onClick?: () => void;
}) => {
  return (
    <div>
      <label htmlFor="button">Button</label>
      <button id="button" onClick={onClick}>
        {text}
      </button>
    </div>
  );
};
