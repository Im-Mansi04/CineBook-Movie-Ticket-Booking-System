import { useMemo } from 'react';
const rows = 'ABCDEFGH'.split('');
export default function SeatMap({ booked=[], selected=[], onToggle }) {
  const taken = useMemo(()=>new Set(booked),[booked]); const chosen = useMemo(()=>new Set(selected),[selected]);
  return <div className="seat-map-wrap"><div className="screen-curve"><span>SCREEN THIS WAY</span></div><div className="seat-map">{rows.map(row=><div className="seat-row" key={row}><span className="row-label">{row}</span>{Array.from({length:10},(_,i)=>`${row}${i+1}`).map(seat=>{const isTaken=taken.has(seat),isSelected=chosen.has(seat);return <button key={seat} type="button" disabled={isTaken} onClick={()=>onToggle(seat)} className={`seat ${isTaken?'seat-taken':isSelected?'seat-selected':'seat'}`} aria-label={`Seat ${seat}`}>{i+1}</button>})}<span className="row-label">{row}</span></div>)}</div><div className="seat-legend"><span><i className="legend-seat available"/> Available</span><span><i className="legend-seat selected"/> Selected</span><span><i className="legend-seat taken"/> Occupied</span></div></div>;
}
