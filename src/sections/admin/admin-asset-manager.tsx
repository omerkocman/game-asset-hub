import type { UploadedAssetFile } from 'src/components/asset-file-uploader';
import type { AssetItem, GameEngine, LicenseType, AssetCategory } from 'src/types';

import { useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Switch from '@mui/material/Switch';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Avatar from '@mui/material/Avatar';
import Dialog from '@mui/material/Dialog';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import FormControlLabel from '@mui/material/FormControlLabel';

import { toast } from 'src/utils/toast';

import { assetService } from 'src/services';
import { ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { AssetFileUploader, computeAssetFileSummary } from 'src/components/asset-file-uploader';

const ALL_ENGINES: GameEngine[] = ['Unity', 'Unreal Engine', 'Godot', 'Blender'];

const DEFAULT_THUMBNAIL = '/assets/images/game-assets/fantasy-kingdom-3d.jpg';

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.readAsDataURL(file);
  });
}

export function AdminAssetManager() {
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('Ömer Koçman');
  const [category, setCategory] = useState<AssetCategory>('3d-models');
  const [price, setPrice] = useState('0');
  const [licenseType, setLicenseType] = useState<LicenseType>('Ticari');
  const [engines, setEngines] = useState<GameEngine[]>(['Unity', 'Unreal Engine']);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedAssetFile[]>([]);
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState(DEFAULT_THUMBNAIL);
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [featured, setFeatured] = useState(true);
  const [spotlight, setSpotlight] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AssetItem | null>(null);

  const loadAssets = async () => {
    const data = await assetService.getAll();
    setAssets(data);
  };

  useEffect(() => {
    loadAssets();
  }, []);

  const handleToggleEngine = (engine: GameEngine) => {
    setEngines((prev) =>
      prev.includes(engine) ? prev.filter((item) => item !== engine) : [...prev, engine]
    );
  };

  const handleThumbnailUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setThumbnailUrl(dataUrl);
  };

  const handleGalleryUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    const urls = await Promise.all(files.map((file) => readFileAsDataUrl(file)));
    setGalleryUrls((prev) => [...prev, ...urls]);
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !shortDescription.trim()) return;

    const { formats, totalSizeMb } = computeAssetFileSummary(uploadedFiles);

    const features = featuresText
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    const finalThumbnail = thumbnailUrl.trim() || DEFAULT_THUMBNAIL;
    const finalGallery = [finalThumbnail, ...galleryUrls.filter((url) => url !== finalThumbnail)];

    await assetService.create({
      title: title.trim(),
      authorName: authorName.trim() || 'Ömer Koçman',
      category,
      price: Number(price) || 0,
      fileSizeMb: totalSizeMb || 1,
      licenseType,
      engineCompatibility: engines.length ? engines : ['Unity'],
      fileFormats: formats.length ? formats : ['.zip'],
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      features: features.length ? features : ['Yüksek kaliteli dijital varlık paketi'],
      thumbnailUrl: finalThumbnail,
      galleryUrls: finalGallery,
      featured,
      spotlight,
    });

    setTitle('');
    setPrice('0');
    setUploadedFiles([]);
    setShortDescription('');
    setDescription('');
    setFeaturesText('');
    setThumbnailUrl(DEFAULT_THUMBNAIL);
    setGalleryUrls([]);
    setFeedback('Yeni paket kaydedildi ve yayınlandı.');
    toast.success('Yeni paket yayınlandı.');
    await loadAssets();
  };

  const handleToggleFeatured = async (id: string) => {
    await assetService.toggleFeatured(id);
    await loadAssets();
  };

  const handleToggleSpotlight = async (id: string) => {
    await assetService.toggleSpotlight(id);
    await loadAssets();
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const deletedTitle = deleteTarget.title;
    await assetService.remove(deleteTarget.id);
    setDeleteTarget(null);
    toast.success(`${deletedTitle} silindi.`);
    await loadAssets();
  };

  const handleCancelDelete = () => {
    setDeleteTarget(null);
    toast.info('Silme işlemi iptal edildi.');
  };

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, lg: 5 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2.5 }}>
            Yeni Dijital Asset Ekle
          </Typography>

          <Box component="form" onSubmit={handleCreate}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                size="small"
                label="Asset Başlığı"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="asset-category-label">Kategori</InputLabel>
                    <Select
                      labelId="asset-category-label"
                      label="Kategori"
                      value={category}
                      onChange={(event) => setCategory(event.target.value as AssetCategory)}
                    >
                      <MenuItem value="3d-models">3D Modeller</MenuItem>
                      <MenuItem value="2d-ui">2D & UI Kitleri</MenuItem>
                      <MenuItem value="audio">Ses & Müzik</MenuItem>
                      <MenuItem value="vfx-shaders">VFX & Shader</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth size="small">
                    <InputLabel id="asset-license-label">Lisans</InputLabel>
                    <Select
                      labelId="asset-license-label"
                      label="Lisans"
                      value={licenseType}
                      onChange={(event) => setLicenseType(event.target.value as LicenseType)}
                    >
                      <MenuItem value="Ticari">Ticari</MenuItem>
                      <MenuItem value="Standart">Standart</MenuItem>
                      <MenuItem value="Açık Kaynak">Açık Kaynak</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    type="number"
                    label="Fiyat (TL)"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    size="small"
                    label="Geliştirici"
                    value={authorName}
                    onChange={(event) => setAuthorName(event.target.value)}
                  />
                </Grid>
              </Grid>

              <AssetFileUploader compact files={uploadedFiles} onChange={setUploadedFiles} />

              <Box>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>
                  Desteklenen Oyun Motorları
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {ALL_ENGINES.map((engine) => (
                    <Chip
                      key={engine}
                      label={engine}
                      size="small"
                      clickable
                      color={engines.includes(engine) ? 'primary' : 'default'}
                      variant={engines.includes(engine) ? 'filled' : 'outlined'}
                      onClick={() => handleToggleEngine(engine)}
                    />
                  ))}
                </Stack>
              </Box>

              <TextField
                fullWidth
                size="small"
                label="Kısa Açıklama"
                value={shortDescription}
                onChange={(event) => setShortDescription(event.target.value)}
                required
              />

              <TextField
                fullWidth
                size="small"
                multiline
                rows={3}
                label="Detaylı Açıklama"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />

              <TextField
                fullWidth
                size="small"
                multiline
                rows={3}
                label="Özellikler"
                placeholder="Her satıra bir özellik yazabilirsiniz"
                value={featuresText}
                onChange={(event) => setFeaturesText(event.target.value)}
              />

              <Stack spacing={1}>
                <TextField
                  fullWidth
                  size="small"
                  label="Kapak Görseli URL"
                  value={thumbnailUrl}
                  onChange={(event) => setThumbnailUrl(event.target.value)}
                />

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    startIcon={<Iconify icon="solar:gallery-bold" width={16} />}
                  >
                    Kapak Görseli Yükle
                    <input hidden type="file" accept="image/*" onChange={handleThumbnailUpload} />
                  </Button>

                  <Button
                    component="label"
                    variant="outlined"
                    size="small"
                    color="inherit"
                    startIcon={<Iconify icon="mingcute:add-line" width={16} />}
                  >
                    Galeri Görseli Ekle ({galleryUrls.length})
                    <input
                      hidden
                      multiple
                      type="file"
                      accept="image/*"
                      onChange={handleGalleryUpload}
                    />
                  </Button>
                </Stack>

                {thumbnailUrl && (
                  <Box
                    component="img"
                    src={thumbnailUrl}
                    alt="Kapak önizleme"
                    sx={{ width: 1, height: 130, objectFit: 'cover', borderRadius: 1 }}
                  />
                )}
              </Stack>

              <FormControlLabel
                control={
                  <Switch
                    checked={featured}
                    onChange={(event) => setFeatured(event.target.checked)}
                  />
                }
                label="Ana Sayfa Slider Alanında Öne Çıkar"
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={spotlight}
                    onChange={(event) => setSpotlight(event.target.checked)}
                  />
                }
                label="Vitrin Kartlarında Göster"
              />

              <Button type="submit" variant="contained">
                Asset Kaydet
              </Button>

              {feedback && (
                <Alert severity="success" onClose={() => setFeedback(null)}>
                  {feedback}
                </Alert>
              )}
            </Stack>
          </Box>
        </Card>
      </Grid>

      <Grid size={{ xs: 12, lg: 7 }}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Yayındaki Assetler ({assets.length})
          </Typography>

          <Stack spacing={1.5}>
            {assets.map((asset) => (
              <Stack
                key={asset.id}
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
                spacing={2}
                sx={(theme) => ({
                  p: 1.5,
                  borderRadius: 1.5,
                  border: `1px solid ${theme.vars.palette.divider}`,
                })}
              >
                <Stack direction="row" spacing={2} alignItems="center" sx={{ minWidth: 0 }}>
                  <Avatar
                    variant="rounded"
                    src={asset.thumbnailUrl}
                    alt={asset.title}
                    sx={{ width: 56, height: 56, flexShrink: 0 }}
                  />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" noWrap>
                      {asset.title}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.5 }}>
                      <Label color="info" variant="soft">
                        {ASSET_CATEGORY_LABELS[asset.category]}
                      </Label>
                      <Typography variant="caption" color="text.secondary">
                        {asset.price === 0 ? 'Ücretsiz' : `${asset.price} TL`}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>

                <Stack direction="row" alignItems="center" spacing={1} sx={{ flexShrink: 0 }}>
                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        checked={asset.featured}
                        onChange={() => handleToggleFeatured(asset.id)}
                      />
                    }
                    label={<Typography variant="caption">Slider</Typography>}
                  />

                  <FormControlLabel
                    control={
                      <Switch
                        size="small"
                        color="secondary"
                        checked={Boolean(asset.spotlight)}
                        onChange={() => handleToggleSpotlight(asset.id)}
                      />
                    }
                    label={<Typography variant="caption">Vitrin</Typography>}
                  />

                  <IconButton
                    color="error"
                    size="small"
                    aria-label="Sil"
                    onClick={() => setDeleteTarget(asset)}
                  >
                    <Iconify icon="solar:trash-bin-trash-bold" width={18} />
                  </IconButton>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Card>
      </Grid>

      <Dialog open={Boolean(deleteTarget)} onClose={handleCancelDelete} maxWidth="xs" fullWidth>
        <DialogTitle>Ürünü Silmeyi Onayla</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary">
            <strong>{deleteTarget?.title}</strong> paketini silmek istediğinizi onaylıyor musunuz?
            Bu işlem geri alınamaz.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={handleCancelDelete}>
            Vazgeç
          </Button>
          <Button variant="contained" color="error" onClick={handleConfirmDelete}>
            Evet, Sil
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
}
