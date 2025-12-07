import { Header } from "src/Components/Header";
import { Container } from "./styles";
import { Highlight } from "src/Components/Highlight";
import { ButtonIcon } from "src/Components/ButtonIcon";
import { PlusIcon } from "phosphor-react-native";
import { Input } from "src/Components/input";
import { Form } from "./styles";


export function Players() {
    return (
        <Container>
            <Header showBackButton/>
            <Highlight 
                title="Nome da turma"
                subtitle="Adicione a galera e separe os times" 
            />
            <Form>
                <Input placeholder="Nome do participante"/>
                <ButtonIcon icon={PlusIcon}/>
            </Form>
        </Container>
    )
}