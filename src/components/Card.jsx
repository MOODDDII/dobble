export const Card = ({
    symbols,
    onSelect,
    type = "main"
}) => {
    return (
        <div className={`card card--${type}`}>
            {symbols.map((symbol, index) => (
                <button
                    key={index}
                    type="button"
                    className="symbol"
                    onClick={() => onSelect(symbol)}
                >
                    {symbol}
                </button>
            ))}
        </div>
    );
};
