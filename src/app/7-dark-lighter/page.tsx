export default function Page () {
    return (
        <ThemeProvider>
            <Container>
                <ThemeSwitch />

                    <h1>Título da página</h1>

                    <p className="my-5">Conteúdo da página</p>

                    <button label="clique aqui" onClick={() => {}} />
            </Container>
        </ThemeProvider>
    );
}