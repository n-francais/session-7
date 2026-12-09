# Crédits des voix

Les répliques de `assets/voice/raw/` ont été générées en local avec [Piper](https://github.com/OHF-Voice/piper1-gpl) (paquet `piper-tts`), à partir des voix françaises de [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main/fr/fr_FR). Les fichiers `.onnx` des voix ne sont pas dans le dépôt.

| Voix | Locuteur | Licence des données (MODEL_CARD) | Fichiers |
|---|---|---|---|
| `fr_FR-tom-medium` | homme (unique) | AGPLv3 ([dataset](https://git.bksp.space/Tjiho/French-tts-model-piper)) | `j4_repondeur.wav` (×1,35), `j4_porte.wav` (×1,6), `j6_repondeur.wav` (×1,35) |
| `fr_FR-upmc-medium` | `pierre` (id 1), homme | CC BY-SA 4.0 ([upmc-pierre-data](https://github.com/marytts/upmc-pierre-data)) | `j3_journaliste.wav` (×1,0), `j5_voisin.wav` (×1,1) |
| `fr_FR-siwis-medium` | femme (unique) | CC BY 4.0 ([SIWIS](https://datashare.is.ed.ac.uk/handle/10283/2353)) | `noctis_bienvenue.wav` (×1,15), `noctis_bonne_nuit.wav` (×1,15), `j5_noctis.wav` (×1,0) |

Le facteur entre parenthèses est le `length_scale` de Piper (plus grand = plus lent).

Attribution à afficher dans les crédits du jeu :
- Voix « siwis » : SIWIS French Speech Synthesis Database, University of Edinburgh, CC BY 4.0.
- Voix « pierre » : UPMC Pierre (MaryTTS), CC BY-SA 4.0.
- Voix « tom » : Tjiho, French-tts-model-piper, AGPLv3.

## Variante sans AGPL

`raw/alt_pierre/` contient les trois répliques du tueur (`j4_repondeur`, `j4_porte`, `j6_repondeur`) régénérées avec `fr_FR-upmc-medium`, locuteur `pierre` (CC BY-SA 4.0), plus lentes (×1,45 et ×1,7) et moins bruitées (noise_scale 0,4), pour remplacer la voix « tom » (AGPLv3) si besoin.
