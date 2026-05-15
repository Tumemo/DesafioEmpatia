import { PlusCircle, TreeDeciduous } from "lucide-react"
import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./components/ui/dialog"
import { Button, buttonVariants } from "./components/ui/button"
import { Label } from "./components/ui/label"
import { Input } from "./components/ui/input"
import { useEffect, useState } from "react"
import axios from "axios"
import { Card, CardHeader, CardTitle } from "./components/ui/card"

function App() {

  const [nome, setNome] = useState("")
  const [nomeCriador, setNomeCriador] = useState("")
  const [empatias, setEmpatias] = useState([])

  async function AdicionarEmpatia(evento: React.SubmitEvent<HTMLFormElement>) {
    evento.preventDefault()

    try {
      await axios.post("http://localhost:8090/api/collections/Textos/records", {
        texto: nome,
        nomeCriador: nomeCriador
      })
      alert("Empatia Adicionada")
    } catch (error) {
      console.log(error)
    }
  }

  async function CarregarEmpatias() {
    try {
      const res = await axios.get("http://localhost:8090/api/collections/Textos/records")
      setEmpatias(res.data.items)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    CarregarEmpatias()
  }, [])


  return (
    <main className="p-5 space-y-4">
      <section className="flex justify-between">
        <div className="flex gap-2 items-center">
          <TreeDeciduous />
          <h2 className="text-2xl">Árvore da Empatia</h2>
        </div>
        <Dialog>
          <DialogTrigger className={buttonVariants({ variant: "default" })}><PlusCircle />Nova Empatia</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="text-2xl">Nova Empatia</DialogTitle>
            </DialogHeader>
            <form onSubmit={AdicionarEmpatia}>
              <div>
                <Label htmlFor="nomeCriador">Digite seu nome:</Label>
                <Input onChange={e => setNomeCriador(e.target.value)} id="nomeCriador" placeholder="Ex: Fulano" />
              </div>
              <div>
                <Label htmlFor="nome">Descreva sua empatia:</Label>
                <Input onChange={e => setNome(e.target.value)} id="nome" placeholder="Ex: Você é inteligente!" />
              </div>
              <div className="flex justify-end gap-2">
                <DialogClose className={buttonVariants({ variant: "secondary" })}>Cancelar</DialogClose>
                <Button type="submit">Adicionar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </section>
      <section>
        <section className="flex gap-4 flex-wrap">
          {empatias.map(empatia =>
            <Card className="w-50 max-w-100 h-30">
              <CardHeader>
                <CardTitle>De: {empatia.nomeCriador}</CardTitle>
                <p>{empatia.texto}</p>
              </CardHeader>
            </Card>
          )}
        </section>
      </section>
    </main >
  )
}

export default App  
