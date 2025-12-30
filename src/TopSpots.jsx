import TopSpot from "./TopSpot";

const TopSpots = ({ spots }) => {
    return (
        <div className="row" data-testid="topspots">
            {spots.map((spot) => (
                <div key={spot.id} className="col-md-6 col-lg-4 mb-4">
                    <TopSpot
                        name={spot.name}
                        description={spot.description}
                        location={spot.location}
                    />
                </div>
            ))}
        </div>
    );
};

export default TopSpots;
