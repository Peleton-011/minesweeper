import Score from "@/components/LeaderBoard/Score";
import useProfile from "../../hooks/useProfile.jsx";
import useFriends from "../../hooks/useFriends.jsx";

import { UserGroup as Friends } from "lucide-react";

import { Link } from "react-router-dom";

import { getDateString, getTimeString } from "@/utils/timeutils";
import { getDifficultyName } from "@/utils/difficulties";

const LeaderBoard = ({
	scoreList,
	deleteScore,
	isOffline,
	isFriends = false,
}) => {
	const { user } = useProfile();
	const { friendsIdList } = useFriends();

	return (
		<>
			{user === null && isFriends ? (
				<h3 className="no-score">
					Please log in to view the leaderboard
				</h3>
			) : friendsIdList.length < 1 && isFriends ? (
				<div>
					<h3 className="no-score">
						You have no friends yet!
						<Link
							to="/friends"
							className="button  play"
						>
							<Friends /> Add some to see their scores!
						</Link>
					</h3>
				</div>
			) : !scoreList.length ? (
				<h3 className="no-score">no scores here! Yet...</h3>
			) : (
				// <ol>
				// 	{scoreList &&
				// 		scoreList.map &&
				// 		scoreList.map((score) => {
				// 			return (
				// 				<li key={score.id}>
				// 					<Score
				// 						score={score}
				// 						deleteScore={
				// 							score.user === user?.id || isOffline
				// 								? deleteScore
				// 								: null
				// 						}
				// 						username={score.username}
				// 					/>
				// 				</li>
				// 			);
				// 		})}
				// </ol>
				<table>
					<tbody>
						{scoreList &&
							scoreList.map &&
							scoreList.map((score, i) => {
								return (
									<tr key={score.id} className="score">
										<td>{i + 1}.</td>
										<td className="time">
											{getTimeString(score.time)}
										</td>
										<td className="date">
											{getDateString(score.date)}
										</td>
										<td>
											{score.userName ? (
												<div
													className={
														"middle" +
														(score.user === user?.id
															? " time"
															: "")
													}
												>
													{score.userName}
												</div>
											) : (
												<>&nbsp;</>
											)}
										</td>
										<td>
											{score.user === user?.id ||
											isOffline ? (
												<button
													onClick={() =>
														deleteScore(score.id)
													}
												>
													X
												</button>
											) : (
												<>&nbsp;</>
											)}
										</td>
									</tr>
								);
							})}
					</tbody>
				</table>
			)}
		</>
	);
};

export default LeaderBoard;
