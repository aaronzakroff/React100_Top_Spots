const TopSpot = ({ name, description, location }) => (
    <div 
        className="card h-100 shadow-sm" 
        data-testid="topspot"
        style={{
            backgroundColor: '#e3f2fd',
            border: '3px solid #dc3545'
        }}
    >
        <div className="card-body d-flex flex-column">
            <h4 className="card-title">{name}</h4>
            <p className="card-text flex-grow-1">{description}</p>
            <a
                href={`https://maps.google.com/?q=${location[0]},${location[1]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-auto"
            >
                Open in Google Maps
            </a>
        </div>
    </div>
);

export default TopSpot;