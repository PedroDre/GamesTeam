import { UserIcon, XIcon } from "phosphor-react-native";
import { Container, Name } from "./styles";
import { ButtonIcon } from "../ButtonIcon";

type Props = {
    name: string
}

export function PlayerCard({name}: Props) {
    return (
        <Container>
            <ButtonIcon icon={UserIcon}/>
            <Name>{name}</Name>
            <ButtonIcon icon={XIcon} type="SECONDARY"/>
        </Container>
    )

}