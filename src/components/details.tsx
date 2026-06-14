import Recepti from "../types";

interface DetailsProps {
    podatki: Recepti[],
    podrobnosti: string,
    spremeniPodrobnosti: (nova: string) => void
}

export default function Details(props: DetailsProps) {
    const podatek = props.podatki.find((rec) => rec.id === props.podrobnosti)
    if (!podatek) {
        return (
            <div>
                <p>Recept ni bil najden.</p>
                <button onClick={() => props.spremeniPodrobnosti("-1")}>Nazaj</button>
            </div>
        )
    }
    return (
        <div>
            <h1>Podrobnosti recepta:</h1>
            <h3>{podatek.naslov}</h3>
            <div>{podatek.vrstaObroka}</div>
            <div>{podatek.kratekOpis}</div>
            <div><ul>{podatek.sestavine.map((sestavina) => 
                <li key = {sestavina}>
                    {sestavina} 
                </li>
            )}</ul></div>
            <div>{podatek.navodila}</div>
            <button onClick={() => props.spremeniPodrobnosti("-1")}>Nazaj</button>
        </div>
    )
}