import Button from "../ui/Button";

type EmptyStateProps = {
  title: string;
  body?: string;
  action?: { label: string; onClick: () => void };
};

export default function EmptyState({ title, body, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
      <p className="font-semibold">{title}</p>
      {body && <p className="text-sm text-muted">{body}</p>}
      {action && (
        <Button
          size="sm"
          variant="outline"
          className="mt-2"
          onClick={action.onClick}
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
