import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import "./InfoBox.css";

export default function InfoBox({ info }) {
  const HOT_URL =
    "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=600&q=80";

  const COLD_URL =
    "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=600&q=80";

  const RAINY_URL =
    "https://images.unsplash.com/photo-1501696461415-6bd6660c6742?auto=format&fit=crop&w=600&q=80";

  const imageUrl =
    info.humidity > 80
      ? RAINY_URL
      : info.temp < 10
      ? COLD_URL
      : HOT_URL;

  return (
    <div className="InfoBox">
      <h1>Weather Information</h1>

      <Card sx={{ maxWidth: 345, margin: "20px auto" }}>
        <CardMedia sx={{ height: 140 }} image={imageUrl} />

        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
            {info.city}
          </Typography>

          <Typography component="div" variant="body2">
            <div>Temperature = {info.temp}°C</div>
            <div>Humidity = {info.humidity}%</div>
            <div>Min Temp = {info.tempMin}°C</div>
            <div>Max Temp = {info.tempMax}°C</div>
            <div>
              Weather: <i>{info.weather}</i> (Feels like {info.feelsLike}°C)
            </div>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
