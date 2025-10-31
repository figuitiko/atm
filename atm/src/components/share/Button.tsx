type ButtonProps = {
  onClick?: () => void;
  label?: string;
  isLeft?: boolean;
  className?: string;
};
export const Button = ({
  label,
  onClick,
  isLeft = false,
  className = "",
}: ButtonProps) => {
  return (
    <div
      className={`flex items-center w-56  ${
        isLeft ? "flex-row justify-end" : "flex-row-reverse justify-end"
      } ${className}`}
    >
      <span>{label}</span>
      <div className="w-5 h-2 bg-third" />
      <button onClick={onClick} className="bg-third w-24 h-16 cursor-pointer" />
    </div>
  );
};
