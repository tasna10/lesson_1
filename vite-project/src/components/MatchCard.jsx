import React from "react";

const MatchCard = ({ match }) => {
  const { league, date, time, stadium, referee, homeTeam, awayTeam, played, homeScore, awayScore, attendance, manOfTheMatch, stats } = match;

  return (
    <div className="match-card">
      <h3 className="league">{league}</h3>
      <p className="teams">{homeTeam} vs {awayTeam}</p>
      <p className="details">{stadium} | {date} at {time}</p>
      <p className="details">Referee: {referee}</p>

      {played ? (
        <div className="match-stats">
          <p className="score">{homeScore} - {awayScore}</p>
          <p>Attendance: {attendance}</p>
          <p>Man of the Match: {manOfTheMatch}</p>
          <p>Possession: {stats.possession}</p>
        </div>
      ) : (
        <p className="not-played">Match not yet played</p>
      )}
    </div> //es anu played false aris tu true
  );
};

export default MatchCard;
