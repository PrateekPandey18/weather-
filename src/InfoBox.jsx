import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import { speedDialActionClasses } from '@mui/material/SpeedDialAction';
import Typography from '@mui/material/Typography';
export default function InfoBox({info}){
    const init = "https://imgs.search.brave.com/PXTsyOhsdUquXQdSkb4CvFhEoY3FoHWod3zUEIH-8k4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE0/OTUzMDk5My9waG90/by9kaWdpdGFsLWh1/bWFuLWhlYWQtY29u/Y2VwdC1mb3ItYWkt/bWV0YXZlcnNlLWFu/ZC1mYWNpYWwtcmVj/b2duaXRpb24tdGVj/aG5vbG9neS5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9SWR1/T1JKVXMxYzFzMG0y/U1hRQU5zSzhJVWh0/bHo4UUFwc0x4TllP/WXJYUT0"
    return(
        
        <div style={{display: "flex",justifyContent:"center"}}>
            
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={init}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
            <p>{info.city}</p>
        </Typography>
        <Typography variant="body2" component={"span"} sx={{ color: 'text.secondary' }}>
            <p>temp:     {info.temp}</p>
            <p>min temp: {info.tempmin}</p>
            <p>max temp: {info.tempMax}</p>
            <p>humidity: {info.humidity}</p>
            <p>The weather is {info.weather} and it feels like {info.feelsLike}</p>
        </Typography>
      </CardContent>
        </Card>
    </div>
        
    )
    

}