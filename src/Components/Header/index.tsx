import { BackButton, BackIcon, Container, Logo } from "./styles";
import logoGame from "@assets/Logo.png";

export function Header() {
    return (
        <Container>
            <BackButton>
                <BackIcon />
            </BackButton>
            <Logo source={ logoGame } />
        </Container>
    )    
}    