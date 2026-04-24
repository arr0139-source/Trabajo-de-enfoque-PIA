import React, { useState } from 'react';
import axios from 'axios';

function App() {
    const [file, setFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null); // Para ver la foto antes de subir
    const [resultado, setResultado] = useState(null);
    const [cargando, setCargando] = useState(false);

    // Manejar la selección del archivo y la vista previa
    const manejarSeleccion = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile)); // Generar la URL de vista previa
            setResultado(null); // Limpiar resultados anteriores
        }
    };

    const enviarAFastRetail = async () => {
        if (!file) return;
        setCargando(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            // Conexión con tu backend FastAPI
            const res = await axios.post('http://127.0.0.1:8000/clasificar', formData);
            // Simular un retraso para la experiencia visual (puedes quitarlo)
            setTimeout(() => setResultado(res.data), 800);
        } catch (error) {
            alert("Error en la conexión con la red neuronal de FastRetail.");
        } finally {
            setTimeout(() => setCargando(false), 800);
        }
    };

    return (
        <div style={styles.appContainer}>
            <header style={styles.appHeader}>
                <div style={styles.logoGroup}>
                    <div style={styles.logoIcon}>F</div>
                    <h1 style={styles.appTitle}>FastRetail <span style={styles.techTitle}>VISION</span></h1>
                </div>
                <p style={styles.headerSub}>Plataforma de Clasificación Inteligente de Productos (IA)</p>
            </header>

            <main style={styles.mainContent}>

                {/* PANEL IZQUIERDO: GESTIÓN DE IMAGEN */}
                <div style={styles.panelLeft}>
                    <h2 style={styles.panelTitle}>Paso 1: Carga de Producto</h2>
                    <label style={styles.uploadZone}>
                        {previewUrl ? (
                            <img src={previewUrl} alt="Vista previa" style={styles.imagePreview} />
                        ) : (
                            <div style={styles.uploadPlaceholder}>
                                <div style={styles.iconUpload}>+</div>
                                <span>Seleccionar Imagen</span>
                                <span style={styles.uploadSubtext}>o arrastra un archivo JPG/PNG</span>
                            </div>
                        )}
                        <input
                            type="file"
                            style={{ display: 'none' }}
                            onChange={manejarSeleccion}
                            accept="image/*"
                        />
                    </label>
                    <button
                        onClick={enviarAFastRetail}
                        disabled={!file || cargando}
                        style={{ ...styles.mainButton, ...((!file || cargando) ? styles.buttonDisabled : {}) }}
                    >
                        {cargando ? <div className="spinner" /> : "Ejecutar Clasificación IA"}
                    </button>
                </div>

                {/* PANEL DERECHO: RESULTADOS DE LA IA */}
                <div style={styles.panelRight}>
                    <h2 style={styles.panelTitle}>Paso 2: Análisis de la IA</h2>

                    {cargando && (
                        <div style={styles.loadingState}>
                            <div className="spinnerLarge" />
                            <p>Analizando píxeles con la Red Neuronal...</p>
                        </div>
                    )}

                    {!cargando && !resultado && (
                        <div style={styles.emptyState}>
                            <div style={styles.iconBrain}>🧠</div>
                            <p>Sube una imagen para ver los resultados de la Inteligencia Artificial.</p>
                        </div>
                    )}

                    {resultado && (
                        <div style={styles.resultsContainer}>
                            <div style={styles.successBadge}>✓ Análisis Exitoso</div>
                            <p style={styles.fileInfo}>Archivo procesado: <strong>{resultado.archivo}</strong></p>

                            <div style={styles.categoryContainer}>
                                {resultado.categorias_detectadas.map((cat, i) => (
                                    <div key={i} style={styles.tagWrap}>
                                        <span style={styles.tagText}>{cat}</span>
                                        <span style={styles.tagConfidence}>98%</span> {/* Simulado para el diseño */}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* ESTILOS CSS IN-LINE Y ANIMACIONES */}
            <style>{`
        body { margin: 0; background-color: #f0f4f8; }
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .spinner { width: 20px; height: 20px; border: 3px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.8s linear infinite; }
        .spinnerLarge { width: 40px; height: 40px; border: 4px solid #dbeafe; border-top-color: #7c3aed; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 15px; }
      `}</style>
        </div>
    );
}

// OBJETO DE ESTILOS MODERNO Y PERSONALIZADO
const styles = {
    appContainer: {
        minHeight: '100vh',
        fontFamily: '"Geist Sans", "Inter", sans-serif',
        color: '#0f172a',
    },
    appHeader: {
        backgroundColor: '#fff',
        padding: '20px 40px',
        borderBottom: '1px solid #e2e8f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
    },
    logoGroup: { display: 'flex', alignItems: 'center', gap: '15px' },
    logoIcon: { backgroundColor: '#7c3aed', color: 'white', width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContext: 'center', fontSize: '20px', fontWeight: '800' },
    appTitle: { fontSize: '24px', fontWeight: '800', margin: 0, letterSpacing: '-0.5px' },
    techTitle: { color: '#7c3aed', fontWeight: '400' },
    headerSub: { color: '#64748b', fontSize: '14px', margin: 0 },
    mainContent: {
        display: 'flex',
        padding: '40px',
        gap: '30px',
        maxWidth: '1200px',
        margin: '0 auto',
        flexWrap: 'wrap'
    },
    panelTitle: { fontSize: '12px', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '1px', fontWeight: '600', marginBottom: '20px' },

    // Panel Izquierdo
    panelLeft: { flex: '1 1 400px', backgroundColor: 'white', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' },
    uploadZone: { border: '2px dashed #e2e8f0', borderRadius: '15px', padding: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', height: '250px', marginBottom: '25px', overflow: 'hidden', backgroundColor: '#f8fafc', transition: 'border-color 0.3s' },
    imagePreview: { maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '10px' },
    uploadPlaceholder: { textAlign: 'center', color: '#64748b' },
    iconUpload: { fontSize: '32px', color: '#cbd5e1', marginBottom: '10px' },
    uploadSubtext: { fontSize: '12px', display: 'block', color: '#94a3b8', marginTop: '5px' },
    mainButton: { width: '100%', padding: '15px', backgroundColor: '#7c3aed', color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', boxShadow: '0 10px 15px -3px rgba(124, 58, 237, 0.3)', transition: 'transform 0.1s, box-shadow 0.2s' },
    buttonDisabled: { backgroundColor: '#cbd5e1', cursor: 'not-allowed', boxShadow: 'none' },

    // Panel Derecho
    panelRight: { flex: '2 1 600px', backgroundColor: '#fff', padding: '30px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)' },
    loadingState: { textAlign: 'center', color: '#64748b', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px' },
    emptyState: { textAlign: 'center', color: '#94a3b8', border: '2px solid #f1f5f9', borderRadius: '15px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', backgroundColor: '#fcfdfe' },
    iconBrain: { fontSize: '48px', marginBottom: '20px', opacity: 0.5 },

    // Resultados
    resultsContainer: { animation: 'fadeIn 0.5s' },
    successBadge: { display: 'inline-block', backgroundColor: '#ecfdf5', color: '#10b981', padding: '5px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '600', marginBottom: '20px' },
    fileInfo: { fontSize: '14px', color: '#64748b', marginBottom: '25px', borderBottom: '1px solid #f1f5f9', paddingBottom: '15px' },
    categoryContainer: { display: 'flex', flexWrap: 'wrap', gap: '12px' },
    tagWrap: { display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '30px', overflow: 'hidden', backgroundColor: '#f8fafc' },
    tagText: { backgroundColor: '#f8fafc', color: '#0f172a', padding: '10px 18px', fontSize: '14px', fontWeight: '500' },
    tagConfidence: { backgroundColor: '#7c3aed', color: 'white', padding: '10px 12px', fontSize: '12px', fontWeight: 'bold', fontFamily: 'monospace' }
};

export default App;