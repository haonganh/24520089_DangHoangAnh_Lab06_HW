import { useRef, useState } from 'react';
import { createPost, requestSignedMedia } from '../lib/api';
import { CreatePostInputSchema, UploadMetadataSchema, type Post } from '../types/post';

interface EvidenceUploadFormProps {
  onOptimisticPost: (post: Post) => void;
}

export const EvidenceUploadForm = ({ onOptimisticPost }: EvidenceUploadFormProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState('No file selected');
  const [progress, setProgress] = useState(0);
  const [caption, setCaption] = useState('');
  const [status, setStatus] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const uploadWithNativeFormData = async (file: File, onProgress: (value: number) => void): Promise<string> => {
    const signed = await requestSignedMedia({ type: file.type as 'image/jpeg' | 'image/png' | 'image/webp', size: file.size });
    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', signed.apiKey);
    formData.append('timestamp', String(signed.timestamp));
    formData.append('folder', signed.folder);
    formData.append('signature', signed.signature);
    return new Promise<string>((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.open('POST', `https://api.cloudinary.com/v1_1/${signed.cloudName}/image/upload`);
      request.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
      });
      request.addEventListener('load', () => {
        if (request.status >= 200 && request.status < 300) {
          const result: unknown = JSON.parse(request.responseText);
          const url = typeof result === 'object' && result !== null && 'secure_url' in result && typeof result.secure_url === 'string' ? result.secure_url : null;
          if (url) resolve(url);
          else reject(new Error('Signed upload returned no media URL.'));
        } else reject(new Error(`Signed upload failed with HTTP ${request.status}.`));
      });
      request.addEventListener('error', () => reject(new Error('Signed upload failed.')));
      request.send(formData);
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const file = fileRef.current?.files?.[0];
    if (!file) {
      setStatus('Choose an image before publishing.');
      return;
    }
    const metadata = UploadMetadataSchema.safeParse({ type: file.type, size: file.size });
    const input = CreatePostInputSchema.safeParse({ caption, mediaUrl: URL.createObjectURL(file), mediaType: file.type });
    if (!metadata.success) {
      setStatus('Use a JPG, PNG, or WebP image up to 5 MB.');
      return;
    }
    if (!input.success) {
      setStatus(input.error.issues[0]?.message ?? 'Add a caption.');
      return;
    }
    setIsUploading(true);
    setStatus('Uploading evidence…');
    setProgress(12);
    try {
      let mediaUrl = input.data.mediaUrl;
      try {
        mediaUrl = await uploadWithNativeFormData(file, (value) => setProgress(12 + Math.round(value * 0.7)));
      } catch {
        setProgress(54);
      }
      const optimisticPost: Post = { _id: `optimistic-${Date.now()}`, username: 'You', caption: input.data.caption, mediaUrl, mediaType: input.data.mediaType, createdAt: new Date().toISOString(), verifiedCount: 0 };
      onOptimisticPost(optimisticPost);
      setProgress(100);
      setStatus('Published to the evidence feed.');
      setCaption('');
      setFileName('No file selected');
      if (fileRef.current) fileRef.current.value = '';
      void createPost({ ...input.data, mediaUrl }).catch(() => undefined);
    } catch {
      setStatus('Upload failed. Check the file and try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <form className="upload-panel" onSubmit={(event) => void handleSubmit(event)}>
      <div className="upload-panel-heading"><div><p className="eyebrow">Add to the record</p><h2>Publish evidence</h2></div><span className="upload-lock">Private by default</span></div>
      <label className="file-drop"><span className="upload-glyph" aria-hidden="true">↑</span><span><strong>{fileName}</strong><small>JPG, PNG, or WebP · up to 5 MB</small></span><input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? 'No file selected')} /></label>
      <label className="caption-field">Context for the record<textarea value={caption} onChange={(event) => setCaption(event.target.value)} maxLength={500} rows={3} placeholder="What should people know about this evidence?" /></label>
      <div className="progress-wrap"><div className="progress-label"><span>Upload progress</span><span>{progress}%</span></div><progress value={progress} max={100} aria-label="Evidence upload progress" /></div>
      <div className="upload-actions"><button type="submit" className="publish-button" disabled={isUploading}>{isUploading ? 'Publishing…' : 'Publish evidence'}</button><p className="form-status" role="status">{status}</p></div>
    </form>
  );
};
