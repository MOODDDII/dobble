export const Card = ({ symbols, onSelect }) => {
    return (
        <div className="card">
            {symbols.map((symbol, index) => (
                <div key={index} className="symbol" onClick={() => onSelect(symbol)}>
                    {symbol}
                </div>
            ))}
        </div>
    );
};
