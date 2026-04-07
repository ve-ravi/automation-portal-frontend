export default function SuccessPage() {
  return (
    <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ color: '#28a745' }}>Success!</h1>
      <p style={{ fontSize: '18px', marginTop: '20px' }}>
        Form submitted successfully
      </p>
      <div
        style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#d4edda',
          borderRadius: '4px',
          color: '#155724',
        }}
      >
        Your submission has been received and processed.
      </div>
    </div>
  );
}
