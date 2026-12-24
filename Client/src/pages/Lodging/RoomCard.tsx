import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Card,
  CardMedia,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Dialog,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Close as CloseIcon,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";

import "./RoomCard.css";

interface RoomCardProps {
  id: string;
  title: string;
  maxCapacity: number;
  size: string;
  price: string;
  images: { id: number; url: string; alt: string }[];
}

const RoomCard: React.FC<RoomCardProps> = ({
  id,
  maxCapacity,
  size,
  price,
  images,
}) => {
  const { t } = useTranslation("home");
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const cabinTitle = t("roomDetailCabinTitle", { id });
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const currentImage = images[selectedImageIndex];

  const handleOpen = (index: number = 0) => {
    setSelectedImageIndex(index);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleNextImage = () => {
    setSelectedImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const handlePrevImage = () => {
    setSelectedImageIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedImageIndex((prevIndex) =>
          prevIndex === images.length - 1 ? 0 : prevIndex + 1,
        );
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedImageIndex((prevIndex) =>
          prevIndex === 0 ? images.length - 1 : prevIndex - 1,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, images.length]);

  useEffect(() => {
    if (!open) return;
    thumbRefs.current[selectedImageIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [open, selectedImageIndex]);

  return (
    <>
      <Card
        className="roomCard"
        onClick={() => navigate(`/Lodging/rooms/${id}`)}
        sx={{
          height: { xs: 420, md: 520 },
        }}
      >
        {/* Imagen principal con overlay de información */}
        <Box
          className="roomCardMediaWrap"
          sx={{ height: "calc(100% - 56px)" }}
          onClick={(e) => {
            e.stopPropagation();
            handleOpen(0);
          }}
        >
          <CardMedia
            component="img"
            image={images[0]?.url || ""}
            alt={images[0]?.alt || cabinTitle}
            className="roomCardMedia"
          />

          {/* Capa oscura inferior para destacar el texto */}
          <Box className="roomCardGradient" />

          {/* Contenido principal: nombre y precio */}
          <Box
            className="roomCardOverlayContent"
            sx={{
              left: { xs: 16, md: 24 },
              right: { xs: 16, md: 24 },
              bottom: { xs: 16, md: 72 },
            }}
          >
            <Typography
              variant="h6"
              component="h2"
              className="roomCardTitle"
            >
              {cabinTitle}
            </Typography>

            <Typography
              variant="subtitle2"
              className="roomCardSubtitle"
            >
              {t("roomDetailFrom")}{" "}
              <span className="roomCardSubtitlePrice">{price}</span>
            </Typography>

            {/* Capacidad y tamaño, sin mostrar número de habitaciones */}
            <Box
              className="roomCardMetaRow"
            >
              <Box className="roomCardMetaItem">
                <Typography variant="body2">{maxCapacity}</Typography>
                <Typography variant="body2">
                  {maxCapacity === 1
                    ? t("roomCardPersonSingular")
                    : t("roomCardPersonPlural")}
                </Typography>
              </Box>

              <Box className="roomCardMetaItem">
                <Typography variant="body2">{size}</Typography>
              </Box>
            </Box>
          </Box>

          {images.length > 1 && (
            <Chip
              label={t("roomCardMorePhotos", { count: images.length - 1 })}
              size="small"
              className="roomCardMoreChip"
            />
          )}
        </Box>

        {/* Botón de detalle fijo al fondo para mantener mismo alto */}
        <Box className="roomCardFooter">
          <Button
            variant="outlined"
            size="small"
            className="roomCardDetailButton"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/Lodging/rooms/${id}`);
            }}
          >
            {t("roomCardViewDetail")}
          </Button>
        </Box>
      </Card>

      <Dialog
        open={open}
        onClose={handleClose}
        fullScreen={fullScreen}
        maxWidth={false}
        sx={{ zIndex: (muiTheme) => muiTheme.zIndex.snackbar + 1 }}
        slotProps={{
          paper: { className: "roomGalleryPaper" },
          backdrop: { className: "roomGalleryBackdrop" },
        }}
      >
        <Box className="roomGallery">
          <Box className="roomGalleryHeader">
            <Box className="roomGalleryHeading">
              <Typography className="roomGalleryEyebrow">
                {t("roomCardGalleryLabel")}
              </Typography>
              <Typography component="h2" className="roomGalleryTitle">
                {cabinTitle}
              </Typography>
            </Box>

            <Box className="roomGalleryHeaderMeta">
              <Typography className="roomGalleryCounter">
                {String(selectedImageIndex + 1).padStart(2, "0")}
                <span> / {String(images.length).padStart(2, "0")}</span>
              </Typography>
              <IconButton
                onClick={handleClose}
                className="roomGalleryClose"
                aria-label={t("roomCardClose")}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>

          <Box className="roomGalleryStage">
            {currentImage?.url && (
              <>
                <CardMedia
                  component="img"
                  image={currentImage.url}
                  alt=""
                  aria-hidden
                  className="roomGalleryBackdropImage"
                />
                <CardMedia
                  component="img"
                  image={currentImage.url}
                  alt={currentImage.alt}
                  className="roomGalleryImage"
                />
              </>
            )}

            {images.length > 1 && (
              <>
                <IconButton
                  onClick={handlePrevImage}
                  aria-label={t("roomDetailPrevImage")}
                  className="roomGalleryNav roomGalleryNavPrev"
                >
                  <ChevronLeft />
                </IconButton>
                <IconButton
                  onClick={handleNextImage}
                  aria-label={t("roomDetailNextImage")}
                  className="roomGalleryNav roomGalleryNavNext"
                >
                  <ChevronRight />
                </IconButton>
              </>
            )}
          </Box>

          {images.length > 1 && (
            <Box className="roomGalleryThumbs" role="list">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  ref={(node) => {
                    thumbRefs.current[index] = node;
                  }}
                  className={[
                    "roomGalleryThumb",
                    index === selectedImageIndex ? "roomGalleryThumbActive" : "",
                  ].join(" ")}
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={image.alt}
                  aria-current={index === selectedImageIndex ? "true" : undefined}
                >
                  <img src={image.url} alt="" />
                </button>
              ))}
            </Box>
          )}

          <Box className="roomGalleryFooter">
            <Typography className="roomGalleryCaption">
              {currentImage?.alt ||
                t("roomCardImageOf", {
                  current: selectedImageIndex + 1,
                  total: images.length,
                })}
            </Typography>
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default RoomCard;
