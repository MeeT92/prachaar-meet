type Props = {
  label: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

export default function Input({ label, error, ...props }: Props) {
  return (
    <div>
      <label>{label}</label>
      <input {...props} />
      {error && <p>{error}</p>}
    </div>
  );
}
