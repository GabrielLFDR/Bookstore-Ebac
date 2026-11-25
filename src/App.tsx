import Home from './components/Home'
import { UniversalGlobalStyle, PageShell } from './styles/universalComponents';


function App() {

  return (
    <>
      <UniversalGlobalStyle />
      <PageShell>
        <Home />
      </PageShell>
    </>

  )
}

export default App
