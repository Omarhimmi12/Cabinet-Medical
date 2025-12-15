import { useSelector } from "react-redux";

export default function Planning() {

  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];

  // 🔹 Redux data
  const rdv = useSelector(state => state.rdv.list);
  const consultations = useSelector(state => state.consultations.list);
  const patients = useSelector(state => state.patients.list);

  // 🔍 Helper: get patient full name by ID
  const getPatientName = (id) => {
    const p = patients.find(p => p.id === Number(id));
    return p ? `${p.nom} ${p.prenom}` : "Patient inconnu";
  };

  // 📅 Today RDV
  const todayRDV = rdv
    .filter(r => r.date === todayStr)
    .map(r => ({
      type: "RDV",
      heure: r.heure || "",
      patient: getPatientName(r.patient),
      motif: r.motif,
      statut: r.statut
    }));

  // 🩺 Today consultations
  const todayConsultations = consultations
    .filter(c => c.date === todayStr)
    .map(c => ({
      type: "Consultation",
      heure: c.heure || "",
      patient: c.patient, // already a name
      motif: c.motif,
      statut: "Effectuée"
    }));

  // 🔀 Merge & sort by hour (if exists)
  const planning = [...todayRDV, ...todayConsultations].sort((a, b) => {
    if (!a.heure) return 1;
    if (!b.heure) return -1;
    return a.heure.localeCompare(b.heure);
  });

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Planning du jour</h2>

      {planning.length === 0 ? (
        <div className="alert alert-info">
          Aucun rendez-vous ni consultation aujourd’hui.
        </div>
      ) : (
        <ul className="list-group shadow-sm">

          {planning.map((item, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {/* Left */}
              <div>
                <span
                  className={`badge me-2 ${
                    item.type === "RDV" ? "bg-primary" : "bg-success"
                  }`}
                >
                  {item.type}
                </span>

                <strong>{item.patient}</strong>
                <div className="text-muted small">
                  {item.motif}
                </div>
              </div>

              {/* Right */}
              <div className="text-end">
                {item.heure && (
                  <div className="fw-bold">{item.heure}</div>
                )}
                <span className="badge bg-secondary">
                  {item.statut}
                </span>
              </div>
            </li>
          ))}

        </ul>
      )}
    </div>
  );
}