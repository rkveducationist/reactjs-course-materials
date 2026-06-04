import Card  from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";

function MuiCard() {
    return (
    <Card sx={{maxWidth: 300, margin: 2}}>
            <CardContent>
                <Typography variant="h5">Material UI Card</Typography>
                <Typography variant="body2">
                    This is styled using Material UI
                </Typography>
                <Button variant="contained" sx={{marginTop: 2}}>Click Me</Button>
            </CardContent>
        </Card>
    )
}

export default MuiCard;