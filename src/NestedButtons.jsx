function NestedButtons() {
  const handleInnerClick = (e) => {
    e.stopPropagation()
    alert('Inner button clicked!')
  }

  const handleOuterClick = () => {
    alert('Outer container clicked!')
  }

  return (
    <div
      onClick={handleOuterClick}
      style={{
        border: '2px solid blue',
        padding: '20px',
        margin: '20px',
        cursor: 'pointer',
        backgroundColor: '#e3f2fd',
      }}
    >
      <p>Outer Container</p>
      <button
        onClick={handleInnerClick}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
        }}
      >
        Inner Button
      </button>
    </div>
  )
}

export default NestedButtons
