import React, { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Polyline, Marker, CircleMarker, Tooltip, useMap } from 'react-leaflet'
import { Icon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import '../../styles/location-map.css'

type Ponto = { nome: string; pos: [number, number] }
type Rota = { origem: Ponto; pontos: [number, number][] | null; km: number; min: number }

// TROQUE pelas coordenadas e pelo nome reais da universidade
const CAMPUS: Ponto = { nome: 'Campus universitário', pos: [-8.8947871, 13.2007732] }

// Pontos de partida de exemplo (coordenadas aproximadas)
const ORIGENS: Ponto[] = [
  { nome: 'Mutamba (centro)', pos: [-8.8159, 13.2343] },
  { nome: 'Largo 1.º de Maio', pos: [-8.8383, 13.2344] },
  { nome: 'Kilamba', pos: [-8.996, 13.276] },
]


const myIcon = new Icon({
  iconUrl: '/favicon/favicon-96x96.png',
  iconRetinaUrl: '/favicon/favicon-96x96.png',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  popupAnchor: [-3, -76],
  shadowUrl: 'my-icon-shadow.png',
  shadowRetinaUrl: 'my-icon-shadow@2x.png',
  shadowSize: [68, 95],
  shadowAnchor: [22, 94]
});
function Enquadrar({ pontos }: { pontos: [number, number][] }) {
  const map = useMap()
  useEffect(() => {
    map.fitBounds(pontos, { padding: [56, 56] })
  }, [map, pontos])
  return null
}

export default function LocationMap() {
  const [origem, setOrigem] = useState<Ponto>(ORIGENS[0])
  const [rota, setRota] = useState<Rota | null>(null)
  const [aviso, setAviso] = useState('')
  const escolheuPonto = useRef(false)

  useEffect(() => {
    const controlo = new AbortController()
    const [aLat, aLng] = origem.pos
    const [bLat, bLng] = CAMPUS.pos

    fetch(
      `https://router.project-osrm.org/route/v1/driving/${aLng},${aLat};${bLng},${bLat}?overview=full&geometries=geojson`,
      { signal: controlo.signal },
    )
      .then((r) => {
        if (!r.ok) throw new Error('Rota indisponível')
        return r.json()
      })
      .then((dados) => {
        const r = dados.routes[0]
        setRota({
          origem,
          pontos: r.geometry.coordinates.map(([lng, lat]: number[]) => [lat, lng]),
          km: r.distance / 1000,
          min: Math.round(r.duration / 60),
        })
      })
      .catch((e) => {
        if (e.name !== 'AbortError') setRota({ origem, pontos: null, km: 0, min: 0 })
      })

    return () => controlo.abort()
  }, [origem])

  const actual = rota?.origem === origem ? rota : null
  const reta = useMemo(() => [origem.pos, CAMPUS.pos], [origem])
  const linha = actual?.pontos ?? reta

  const usarMinhaLocalizacao = () => {
    escolheuPonto.current = false
    setAviso('')

    if (!navigator.geolocation) {
      setAviso('O seu navegador não permite obter a localização.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (escolheuPonto.current) return
        setOrigem({ nome: 'A minha localização', pos: [coords.latitude, coords.longitude] })
      },
      () => {
        if (escolheuPonto.current) return
        setAviso('Não foi possível obter a localização. Escolha um ponto da lista.')
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    )
  }

  // pede a localização quando a página abre
  useEffect(() => {
    usarMinhaLocalizacao()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const botao = (activo: boolean) =>
    `flex w-full items-center gap-3 rounded-md px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FFC62E] ${activo ? 'bg-white text-[#10264A] font-semibold' : 'text-white hover:bg-white/10'
    }`

  return (
    <div className="isolate grid overflow-hidden rounded-2xl bg-[#10264A] lg:grid-cols-[22rem_1fr]">
      <aside className="flex flex-col gap-6 p-6 md:p-8">
        <div>
          <h3 className="mb-3 text-xl font-bold text-white">Sair de</h3>
          <ul className="space-y-1">
            {ORIGENS.map((o) => (
              <li key={o.nome}>
                <button
                  type="button"
                  aria-pressed={origem === o}
                  onClick={() => { setAviso(''); setOrigem(o) }}
                  className={botao(origem === o)}
                >
                  <span className="size-3 rounded-full border-2 border-[#FFC62E]" />
                  {o.nome}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                aria-pressed={origem.nome === 'A minha localização'}
                onClick={usarMinhaLocalizacao}
                className={botao(origem.nome === 'A minha localização')}
              >
                <span className="size-3 rounded-full bg-[#FFC62E]" />
                A minha localização
              </button>
            </li>
          </ul>
          {aviso && <p role="alert" className="mt-3 text-sm text-[#FFC62E]">{aviso}</p>}
        </div>

        <div aria-live="polite" className="mt-auto border-t border-white/20 pt-6 text-white">
          {!actual && <p>A calcular o percurso…</p>}
          {actual?.pontos && (
            <>
              <p className="text-6xl font-bold tabular-nums text-[#FFC62E]">
                {actual.min}<span className="ml-2 text-xl">min</span>
              </p>
              <p className="mt-1 text-white/80">
                {actual.km.toFixed(1).replace('.', ',')} km de carro, sem contar o trânsito
              </p>
            </>
          )}
          {actual && !actual.pontos && (
            <p>Não foi possível calcular a rota. A linha mostra apenas a direção.</p>
          )}
        </div>

        <a
          href={`https://www.google.com/maps/dir/?api=1&origin=${origem.pos}&destination=${CAMPUS.pos}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-md bg-[#FFC62E] px-5 py-3 text-center font-semibold text-[#10264A] hover:bg-[#FFD55F] focus-visible:outline-2 focus-visible:outline-white"
        >
          Abrir no Google Maps
        </a>
      </aside>

      <MapContainer
        center={CAMPUS.pos}
        zoom={13}
        scrollWheelZoom={true}
        className="mapa-campus h-104 w-full lg:h-160"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Camada vetorial: contorno, rota e movimento */}
        <Polyline positions={linha} pathOptions={{ color: '#10264A', weight: 11 }} />
        <Polyline positions={linha} pathOptions={{ color: '#FFC62E', weight: 6 }} />
        <Polyline
          positions={linha}
          className="rota-fluxo"
          pathOptions={{ color: '#FFFFFF', weight: 2, dashArray: '4 14' }}
          interactive={false}
        />

        <CircleMarker
          center={origem.pos}
          radius={8}
          pathOptions={{ color: '#10264A', weight: 4, fillColor: '#fff', fillOpacity: 1 }}
        >
          <Tooltip>{origem.nome}</Tooltip>
        </CircleMarker>

        <Marker position={CAMPUS.pos} icon={myIcon}>
          <Tooltip permanent direction="top" offset={[0, -18]}>{CAMPUS.nome}</Tooltip>
        </Marker>

        <Enquadrar pontos={linha} />
      </MapContainer>
    </div>
  )
}