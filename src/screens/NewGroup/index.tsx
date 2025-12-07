

import { Header } from "src/Components/Header";

import { Highlight } from "src/Components/Highlight";
import { Button } from "src/Components/Button";
import { Input } from "src/Components/input";

import { Container, Content, Icon } from "./styles";


export function NewGroup() {
    
    return (
       <Container>
            <Header showBackButton />
                <Content>
                   <Icon />
                   <Highlight 
                    title="Nova turma"
                    subtitle="Crie uma turma para adicionar pessoas"
                   />
                   <Input placeholder="Cadastre uma turma" /> 
                   <Button title="Criar" style={{ marginTop:15 }}/>
                </Content>
        </Container>
    )
}