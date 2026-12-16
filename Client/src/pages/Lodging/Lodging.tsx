import { Box } from "@mui/material";
import Banner from "../../components/Banner/Banner";

import "./styleLodging.css";

import RoomCard from "./RoomCard";
import { rooms } from "./rooms";
import Footer from "../../components/Footer/Footer";

const Lodging = () => {
  return (
    <Box>
      <Banner
        link={true}
        title="titleLodging1"
        titleTwo="titleLodging2"
        description=""
        linkButton="https://engine.ayenda.co/mangata-beach"
      />

      <Box
        className="d-flex flex-wrap gap-24 arena-granulada"
        style={{ padding: "50px" }}
      >
        {rooms.map((room) => (
          <RoomCard key={room.id} {...room} />
        ))}
      </Box>
      <Footer />
    </Box>
  );
};

export default Lodging;
