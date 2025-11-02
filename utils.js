function cosineSimilarity(vecA, vecB) {
    let dp = 0, magA = 0, magB = 0;
    for (let i = 0; i < vecA.length; i++) {
      dp += vecA[i] * vecB[i];
      magA += vecA[i] ** 2;
      magB += vecB[i] ** 2;
    }
    return dp / (Math.sqrt(magA) * Math.sqrt(magB));
  }
  