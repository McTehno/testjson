import { useState } from "react"

interface AddNewProps {
    spremeniPodrobnosti: (nova: string) => void;
}

const VRSTE = ["zajtrk", "kosilo", "vecerja", "sladica", "malica"];

export default function AddNew(props: AddNewProps) {
    const [naslov, setNaslov] = useState("")
    const [vrstaObroka, setVrstaObroka] = useState(VRSTE[0])
    const [kratekOpis, setKratekOpis] = useState("")
    const [sestavine, setSestavine] = useState([""])
    const [navodila, setNavodila] = useState("")

    async function submitHandler(e: React.FormEvent) {
        e.preventDefault();

        const NovRecept = {
            id: Date.now().toString(),
            naslov,
            vrstaObroka,
            kratekOpis,
            sestavine,
            navodila
        }
        try {
            const answer = await fetch("http://localhost:3000/recepti", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(NovRecept)
            })

            if (answer.ok) {
                alert("poslano!")
                props.spremeniPodrobnosti("-1");
            }
        } catch (e) { console.log("napaka: ", e) }
    }

    return (
        <div>
            <form onSubmit={submitHandler}>
                <h1>Dodaj novi recept: </h1>

                <h3>Naslov Recepta:</h3>
                <input type="text" name="naslov" id="naslov" onChange={(e) => setNaslov(e.target.value)} required></input>

                <h3>Vrsta Recepta: </h3>
                <select name="vrsta" id="vrsta" value={vrstaObroka} onChange={(e) => setVrstaObroka(e.target.value)} required>
                    {VRSTE.map((vrsta) =>
                    (
                        <option value={vrsta} id={vrsta} key={vrsta}>{vrsta}</option>
                    )
                    )}
                </select>

                <h3>Opis Recepta: </h3>
                <input type="text" name="kratekOpis" id="kratekOpis" onChange={(e) => setKratekOpis(e.target.value)} required></input>

                <h3>Sestavine Recepta: </h3>
                <div>
                    {sestavine.map((s, index) => (
                        <input type="text" value={s}
                            onChange={(e) => {
                                const noveSestavine = [...sestavine];
                                noveSestavine[index] = e.target.value;
                                setSestavine(noveSestavine);
                            }} key={index}  required/>
                    )
                    )}
                </div>
                <button type="button" onClick={() => { setSestavine([...sestavine, ""]) }}>Dodaj Sestavino</button>

                <h3>Navodila za pripravo: </h3>
                <input type="text" name="navodila" id="navodila" onChange={(e) => setNavodila(e.target.value)} required></input>

                <button type="submit">Dodaj</button>
                <button type="reset">Zbrisi</button>
                <button type="button" onClick={() => props.spremeniPodrobnosti("-1")}>Nazaj</button>
            </form>
        </div>
    )

}