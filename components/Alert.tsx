type AlertProps = {
  type: "error" | "success";
  message: string;
};

export function Alert({ type, message }: AlertProps) {
  const isError = type === "error";
  return (
    <div
      className={`rounded-lg border px-3 py-2 text-sm ${
        isError ? "border-text/25 bg-text/5 text-text" : "border-primary/30 bg-primary/10 text-text"
      }`}
      role="alert"
    >
      <span className="font-medium">{isError ? "Error: " : "Success: "}</span>
      {message}
    </div>
  );
}
