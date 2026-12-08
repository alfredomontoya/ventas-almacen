import { useEffect, useState } from 'react';

type Preview = { file: File; url: string };

type Props = {
  file: File;
  alt: string;
  className: string;
};

export function FilePreview({ file, alt, className }: Props) {
  const [preview, setPreview] = useState<Preview | null>(null);

  useEffect(() => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreview({ file, url: reader.result });
      }
    };
    reader.readAsDataURL(file);

    return () => reader.abort();
  }, [file]);

  const url = preview?.file === file ? preview.url : null;

  return url === null ? null : (
    <img src={url} alt={alt} width={96} height={96} decoding="async" className={className} />
  );
}
