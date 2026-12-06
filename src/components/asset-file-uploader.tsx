import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export type UploadedAssetFile = {
  id: string;
  name: string;
  ext: string;
  sizeBytes: number;
};

export function extractFileExtension(fileName: string): string {
  const clean = fileName.trim();
  const lastDot = clean.lastIndexOf('.');
  if (lastDot <= 0 || lastDot === clean.length - 1) return '.bin';
  return clean.slice(lastDot).toLowerCase();
}

export function computeAssetFileSummary(files: UploadedAssetFile[]): {
  formats: string[];
  totalSizeBytes: number;
  totalSizeMb: number;
} {
  const formats = Array.from(new Set(files.map((item) => item.ext)));
  const totalSizeBytes = files.reduce((sum, item) => sum + item.sizeBytes, 0);
  const totalSizeMb =
    totalSizeBytes > 0 ? Math.max(1, Math.round((totalSizeBytes / (1024 * 1024)) * 10) / 10) : 0;
  return { formats, totalSizeBytes, totalSizeMb };
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

type AssetFileUploaderProps = {
  files: UploadedAssetFile[];
  onChange: (next: UploadedAssetFile[]) => void;
  compact?: boolean;
};

export function AssetFileUploader({ files, onChange, compact = false }: AssetFileUploaderProps) {
  const { formats, totalSizeBytes } = computeAssetFileSummary(files);

  const handleSelectFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    if (!selected.length) return;

    const mapped: UploadedAssetFile[] = selected.map((file, idx) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${idx}`,
      name: file.name,
      ext: extractFileExtension(file.name),
      sizeBytes: file.size,
    }));

    onChange([...files, ...mapped]);
    event.target.value = '';
  };

  const handleRemove = (id: string) => {
    onChange(files.filter((item) => item.id !== id));
  };

  return (
    <Box
      sx={(theme) => ({
        p: compact ? 2 : 2.5,
        borderRadius: 1.5,
        border: `1px dashed ${theme.vars.palette.divider}`,
        bgcolor: 'background.neutral',
      })}
    >
      <Stack spacing={1.5}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={1.5}
        >
          <Box>
            <Typography variant="subtitle2">Paket Dosyaları</Typography>
            <Typography variant="caption" color="text.secondary">
              Paket içeriğine ait dosyaları ekleyin.
            </Typography>
          </Box>

          <Button
            component="label"
            variant="contained"
            size={compact ? 'small' : 'medium'}
            startIcon={<Iconify icon="mingcute:add-line" width={16} />}
            sx={{ flexShrink: 0 }}
          >
            Dosya Ekle
            <input hidden multiple type="file" onChange={handleSelectFiles} />
          </Button>
        </Stack>

        {files.length > 0 && (
          <>
            <Stack spacing={0.75}>
              {files.map((file) => (
                <Stack
                  key={file.id}
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={1}
                  sx={(theme) => ({
                    px: 1.5,
                    py: 0.75,
                    borderRadius: 1,
                    bgcolor: 'background.paper',
                    border: `1px solid ${theme.vars.palette.divider}`,
                  })}
                >
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ minWidth: 0 }}>
                    <Label color="primary" variant="soft" sx={{ flexShrink: 0 }}>
                      {file.ext}
                    </Label>
                    <Typography variant="body2" noWrap>
                      {file.name}
                    </Typography>
                  </Stack>

                  <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
                    <Typography variant="caption" color="text.secondary">
                      {formatBytes(file.sizeBytes)}
                    </Typography>
                    <IconButton
                      size="small"
                      color="error"
                      aria-label="Dosyayı kaldır"
                      onClick={() => handleRemove(file.id)}
                    >
                      <Iconify icon="mingcute:close-line" width={15} />
                    </IconButton>
                  </Stack>
                </Stack>
              ))}
            </Stack>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.5}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              sx={{ pt: 0.5 }}
            >
              <Stack direction="row" spacing={0.75} alignItems="center" flexWrap="wrap" useFlexGap>
                <Typography variant="caption" color="text.secondary">
                  Formatlar:
                </Typography>
                {formats.map((fmt) => (
                  <Chip key={fmt} label={fmt} size="small" color="primary" variant="outlined" />
                ))}
              </Stack>

              <Typography variant="caption" fontWeight={700} color="text.primary">
                Toplam Boyut: {formatBytes(totalSizeBytes)}
              </Typography>
            </Stack>
          </>
        )}
      </Stack>
    </Box>
  );
}
