
function ConcentricRings() {
  // Layered circles to mimic the screenshot’s orange target rings
  return (
    <div className="relative h-[540px] w-[540px]">
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-orange-600/60 to-red-600/60 blur-3xl opacity-20" />
      {[220, 300, 380, 470].map((size, i) => (
        <div
          key={size}
          className="absolute rounded-full border border-orange-500/40"
          style={{
            width: size,
            height: size,
            right: 30 + i * 8,
            top: 30 + i * 12,
          }}
        />
      ))}
    </div>
  );
}
export default ConcentricRings