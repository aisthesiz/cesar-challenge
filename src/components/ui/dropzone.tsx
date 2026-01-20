import * as React from "react";
import { cn } from "../../lib/cn";
import { FileIcon } from "@radix-ui/react-icons";

type DropzoneProps = {
    id: string;
    name: string;
    files: File[];
    accept?: string;
    error?: string;
    hint?: string;
    onFileChange?: (files: File[]) => void;
};

function parseAccept(accept: string) {
    return accept
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
}

export function Dropzone({
    id,
    name,
    files,
    accept = ".pdf,.doc,.odt,.docx",
    error,
    hint,
    onFileChange,
}: DropzoneProps) {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [isDragOver, setIsDragOver] = React.useState(false);

    const allowed = React.useMemo(() => parseAccept(accept), [accept]);

    function setPickedFiles(next: File[]) {
        onFileChange?.(next);
    }

    function openPicker() {
        inputRef.current?.click();
    }

    function validate(incoming: File[]) {
        if (!allowed.length) return incoming;

        return incoming.filter((f) => {
            const fileName = f.name.toLowerCase();
            return allowed.some((ext) => fileName.endsWith(ext));
        });
    }

    function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
        const picked = Array.from(e.target.files ?? []);
        setPickedFiles(validate(picked));
    }

    function onDrop(e: React.DragEvent<HTMLDivElement>) {
        e.preventDefault();
        setIsDragOver(false);

        const dropped = Array.from(e.dataTransfer.files ?? []);
        setPickedFiles(validate(dropped));

        if (inputRef.current) inputRef.current.value = "";
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openPicker();
        }
    }

    const describedBy =
        [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
            .filter(Boolean)
            .join(" ") || undefined;

    return (
        <div className="flex flex-col gap-2">
            <input
                multiple
                ref={inputRef}
                id={id}
                name={name}
                type="file"
                className="sr-only"
                accept={accept}
                required={false}
                onChange={onInputChange}
                tabIndex={-1}
                aria-describedby={describedBy}
                aria-invalid={error ? "true" : undefined}
            />

            <div
                role="button"
                tabIndex={0}
                onClick={openPicker}
                onKeyDown={onKeyDown}
                onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragOver(true);
                }}
                onDragLeave={() => setIsDragOver(false)}
                onDrop={onDrop}
                className={cn(
                    "rounded-md border bg-white py-10 px-4",
                    "cursor-pointer select-none",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/40",
                    "group-hover:outline-none group-hover:ring-2 group-hover:ring-secondary/40",
                    isDragOver && "bg-secondary/80 border-dashed border-fg/20",
                    error &&
                        "border-danger focus-visible:ring-danger/20 focus-visible:border-danger",
                )}
                aria-label="Upload CV file"
                aria-describedby="Drag and drop or click to select. Allowed files: .pdf, .doc and .odt."
            >
                <div className="flex items-center justify-center gap-2 text-fg-muted">
                    <FileIcon width={32} height={32} />

                    <p className="text-sm">
                        Drag and drop your files or <br />
                        click to select some.
                    </p>
                </div>

                {files.length ? (
                    <div
                        className="border-t mt-5 pt-5 text-sm text-fg"
                        aria-live="polite"
                    >
                        <p>
                            ✳︎ Selected files:{" "}
                            <span className="font-bold">{files.length}</span>
                        </p>
                        <ul className="mt-3 list-decimal list-inside flex flex-col gap-3">
                            {files.map((f) => (
                                <li
                                    key={`${f.name}-${f.size}-${f.lastModified}`}
                                    className="text-sm break-all"
                                >
                                    {f.name}
                                </li>
                            ))}
                        </ul>
                    </div>
                ) : null}
            </div>

            {hint ? (
                <p id={`${id}-hint`} className="text-xs text-fg-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}
