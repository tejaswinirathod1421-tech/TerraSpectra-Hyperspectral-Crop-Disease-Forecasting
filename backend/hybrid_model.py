
import torch
import torch.nn as nn
class CNN3DAutoencoder(nn.Module):
    def __init__(self):
        super().__init__()
        self.encoder = nn.Sequential(
            nn.Conv3d(1, 4, (5, 1, 1), padding=(2, 0, 0)),
            nn.ReLU(),
            nn.Conv3d(4, 4, (1, 3, 3), padding=(0, 1, 1)),
            nn.ReLU()
        )
        self.decoder = nn.Sequential(
            nn.Conv3d(4, 1, kernel_size=1)
        )
    def forward(self, x):
        return self.decoder(self.encoder(x))
class SpectralTransformerAutoencoder(nn.Module):
    def __init__(self):
        super().__init__()
        self.embedding = nn.Linear(1, 64)
        encoder_layer = nn.TransformerEncoderLayer(
            d_model=64,
            nhead=4,
            batch_first=True
        )
        self.encoder = nn.TransformerEncoder(
            encoder_layer, num_layers=2
        )
        self.decoder = nn.Linear(64, 1)
    def forward(self, x):
        x = self.embedding(x)
        x = self.encoder(x)
        return self.decoder(x)
class TerraSpectraHybrid(nn.Module):
    def __init__(self, cnn, transformer):
        super().__init__()
        self.cnn_encoder = cnn.encoder
        self.spectral_embedding = transformer.embedding
        self.spectral_encoder = transformer.encoder
        self.pool = nn.AdaptiveAvgPool3d(1)
        self.fusion = nn.Sequential(
            nn.Linear(68, 64),
            nn.ReLU()
        )
        self.output = nn.Linear(64, 204)
    def forward(self, x):
        cnn_features = self.cnn_encoder(x)
        cnn_features = self.pool(cnn_features).flatten(1)
        spectra = x.mean(dim=(3, 4)).squeeze(1)
        spectra = spectra.unsqueeze(-1)
        features = self.spectral_embedding(spectra)
        features = self.spectral_encoder(features)
        transformer_features = features.mean(dim=1)
        combined = torch.cat(
            [cnn_features, transformer_features], dim=1
        )
        fused = self.fusion(combined)
        return self.output(fused)
def load_hybrid_model(model_path):
    device = torch.device(
        "cuda" if torch.cuda.is_available() else "cpu"
    )
    cnn = CNN3DAutoencoder()
    transformer = SpectralTransformerAutoencoder()
    model = TerraSpectraHybrid(cnn, transformer).to(device)
    state_dict = torch.load(
        model_path,
        map_location=device,
        weights_only=True
    )
    model.load_state_dict(state_dict)
    model.eval()
    return model, device