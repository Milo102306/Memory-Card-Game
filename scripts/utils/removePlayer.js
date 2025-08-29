export function removePlayer(leaderboard, name) {
  let newLeaderboard = [];
  leaderboard.forEach((player) => {
    if(player.name !== name){
      newLeaderboard.push(player)
    }
  });
  return newLeaderboard;
}


export function removePlayerTime(leaderboard, time) {
  let newLeaderboard = [];
  leaderboard.forEach((player) => {
    if(player.time !== time){
      newLeaderboard.push(player)
    }
  });
  return newLeaderboard;
}