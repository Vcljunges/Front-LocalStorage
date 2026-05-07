"use client";

import Container from "./components/Container";
import { ThemeProvider } from "./context/ThemeProvider";
import { ThemeSwitch } from "./components/ThemeSwitch";
import { Button } from "./components/Button";

export default function Page() {
    return (
        <ThemeProvider>
            <ThemeSwitch />
            <Container>
                <h1>Título da página</h1>

                <p className="my-5">Conteúdo da página</p>

                <Button label="clique aqui" />
            </Container>
        </ThemeProvider>
    );
}
