import { useState } from 'react';
import './App.css';

function App() {
    const [preview, setPreview] = useState<string | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center">Photo Previewer</h1>
                </div>
                <div className="card-body">
                    <div className="mb-3">
                        <label htmlFor="fileInput" className="form-label">Select a photo to preview</label>
                        <input id="fileInput" className="form-control" type="file" onChange={handleFileChange} accept="image/*" />
                    </div>

                    {preview && (
                        <div className="text-center mb-3">
                            <p>Preview:</p>
                            <img src={preview} alt="Preview" className="img-thumbnail" style={{ maxWidth: '400px' }} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;
