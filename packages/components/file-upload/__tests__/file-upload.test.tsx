import '@testing-library/jest-dom/vitest';

import { StrictMode } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemInfo,
  FileUploadItemPreview,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadTrigger,
  formatBytes,
  matchesAccept,
  validateFiles,
} from '../src';

function createFile(name: string, size: number, type: string): File {
  const file = new File([new Uint8Array(Math.min(size, 64))], name, { type });

  Object.defineProperty(file, 'size', { value: size });

  return file;
}

describe('file-upload-utils', () => {
  it('formats byte sizes cleanly', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(512)).toBe('512 B');
    expect(formatBytes(1024)).toBe('1 KB');
    expect(formatBytes(2.5 * 1024 * 1024)).toBe('2.5 MB');
  });

  it('matches MIME types, wildcards, and extensions', () => {
    const img = createFile('photo.png', 100, 'image/png');
    const pdf = createFile('doc.pdf', 100, 'application/pdf');

    expect(matchesAccept(img, 'image/*')).toBe(true);
    expect(matchesAccept(img, '.pdf')).toBe(false);
    expect(matchesAccept(pdf, 'image/*,.pdf')).toBe(true);
    expect(matchesAccept(pdf)).toBe(true);
  });

  it('validates type, maxSize, and maxFiles', () => {
    const ok = createFile('a.png', 1000, 'image/png');
    const badType = createFile('b.txt', 100, 'text/plain');
    const tooLarge = createFile('c.png', 5000, 'image/png');
    const extra = createFile('d.png', 100, 'image/png');

    const result = validateFiles({
      existing: [],
      incoming: [ok, badType, tooLarge, extra],
      accept: 'image/*',
      maxSize: 2000,
      maxFiles: 1,
      multiple: true,
    });

    expect(result.accepted).toEqual([ok]);
    expect(result.rejected.map((r) => r.reason)).toEqual([
      'file-invalid-type',
      'file-too-large',
      'too-many-files',
    ]);
  });
});

describe('FileUpload', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(FileUpload.displayName).toBe('IdeasUI.FileUpload');
    expect(FileUploadDropzone.displayName).toBe('IdeasUI.FileUploadDropzone');
    expect(FileUploadTrigger.displayName).toBe('IdeasUI.FileUploadTrigger');
    expect(FileUploadList.displayName).toBe('IdeasUI.FileUploadList');
    expect(FileUploadItem.displayName).toBe('IdeasUI.FileUploadItem');
    expect(FileUploadItemPreview.displayName).toBe('IdeasUI.FileUploadItemPreview');
    expect(FileUploadItemInfo.displayName).toBe('IdeasUI.FileUploadItemInfo');
    expect(FileUploadItemRemove.displayName).toBe('IdeasUI.FileUploadItemRemove');

    expect(FileUpload.Dropzone).toBe(FileUploadDropzone);
    expect(FileUpload.Trigger).toBe(FileUploadTrigger);
    expect(FileUpload.List).toBe(FileUploadList);
    expect(FileUpload.Item).toBe(FileUploadItem);
  });

  it('throws when sub-components are rendered outside FileUpload', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<FileUploadDropzone />)).toThrow(
      '<FileUploadDropzone> must be rendered inside <FileUpload>.',
    );
    spy.mockRestore();
  });

  it('accepts files via input change, displays list, and removes items', async () => {
    const user = userEvent.setup();
    const onFilesChange = vi.fn();
    const sample = createFile('report.pdf', 2048, 'application/pdf');

    render(
      <FileUpload
        multiple
        accept=".pdf"
        description="PDF up to 5 MB"
        label="Documents"
        onFilesChange={onFilesChange}
      />,
    );

    const input = screen.getByLabelText('Documents');

    await user.upload(input, sample);
    expect(onFilesChange).toHaveBeenCalledWith([sample]);
    expect(screen.getByText('report.pdf')).toBeInTheDocument();
    expect(screen.getByText('2 KB')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Remove report.pdf' }));
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    expect(screen.queryByText('report.pdf')).not.toBeInTheDocument();
  });

  it('reports rejected files on drop and uses a native button trigger', () => {
    const onFileReject = vi.fn();
    const badFile = createFile('notes.txt', 100, 'text/plain');

    render(<FileUpload accept="image/*" label="Images" onFileReject={onFileReject} />);

    const buttons = screen.getAllByRole('button');

    expect(buttons).toHaveLength(1);
    const triggerButton = screen.getByRole('button', { name: /drag & drop/i });

    expect(triggerButton.tagName).toBe('BUTTON');

    fireEvent.drop(triggerButton, { dataTransfer: { files: [badFile] } });
    expect(onFileReject).toHaveBeenCalledTimes(1);
    expect(onFileReject.mock.calls[0]?.[0]?.[0]?.reason).toBe('file-invalid-type');
  });

  it('has zero accessibility violations in compound dropzone with nested trigger', async () => {
    const { container } = render(
      <FileUpload multiple accept="image/*" label="Brand assets">
        <FileUpload.Dropzone>
          <p>Drop your images here</p>
          <FileUpload.Trigger>Browse computer</FileUpload.Trigger>
        </FileUpload.Dropzone>
        <FileUpload.List />
      </FileUpload>,
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.getByRole('button', { name: /browse computer/i }).tagName).toBe('BUTTON');
    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });

  it('keeps image preview object URL alive under React StrictMode', () => {
    const file = createFile('logo.png', 2048, 'image/png');
    let counter = 0;
    const revoked: string[] = [];
    const createSpy = vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      counter += 1;

      return `blob:mock-${counter}`;
    });
    const revokeSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation((url) => {
      revoked.push(String(url));
    });

    const { unmount } = render(
      <StrictMode>
        <FileUpload defaultFiles={[file]} label="Logo" />
      </StrictMode>,
    );

    const img = screen.getByRole('img', { name: 'logo.png' });
    const activeSrc = img.getAttribute('src');

    expect(activeSrc).toBeTruthy();
    expect(revoked).not.toContain(activeSrc);

    unmount();
    expect(revoked).toContain(activeSrc);

    createSpy.mockRestore();
    revokeSpy.mockRestore();
  });

  it('has zero accessibility violations across key states', async () => {
    const file = createFile('avatar.png', 4096, 'image/png');
    const { container } = render(
      <div>
        <FileUpload defaultFiles={[file]} description="PNG, JPG up to 5 MB" label="Attachments" />
        <FileUpload
          isInvalid
          errorMessage="Please upload at least one file."
          label="Required document"
          variant="button"
        />
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
