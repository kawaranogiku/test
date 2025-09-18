import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [message, setMessage] = useState<string>('');
    const [error, setError] = useState<boolean>(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
            setMessage(''); // Clear previous messages
        } else {
            setSelectedFile(null);
            setPreview(null);
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            setMessage('Please select a file first.');
            setError(true);
            return;
        }

        const formData = new FormData();
        formData.append('photo', selectedFile);

        try {
            const response = await axios.post('http://localhost:3001/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setMessage(response.data.message);
            setError(false);
        } catch (err) {
            setMessage('Upload failed. Please try again.');
            setError(true);
            console.error(err);
        }
    };

    return (
        <div className="container mt-5">
            <div className="card">
                <div className="card-header">
                    <h1 className="text-center">Photo Upload</h1>
                </div>
                <div className="card-body">
                    <div className="mb-3">
                        <label htmlFor="fileInput" className="form-label">Select a photo to upload</label>
                        <input id="fileInput" className="form-control" type="file" onChange={handleFileChange} accept="image/*" />
                    </div>

                    {preview && (
                        <div className="text-center mb-3">
                            <p>Preview:</p>
                            <img src={preview} alt="Preview" className="img-thumbnail" style={{ maxWidth: '300px' }} />
                        </div>
                    )}

                    <div className="d-grid">
                        <button className="btn btn-primary" onClick={handleUpload} disabled={!selectedFile}>
                            Upload
                        </button>
                    </div>

                    {message && (
                        <div className={`alert mt-3 ${error ? 'alert-danger' : 'alert-success'}`} role="alert">
                            {message}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;