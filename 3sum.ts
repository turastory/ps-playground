function threeSum(nums: number[]) {
  // -4, -1, -1, 0, 1, 1, 2, 2
  // 왜 투포인터가 나왔을까? -> 합이 0이 되도록 해야 함 -> 오른쪽 포인터를 옮기면 합이 증가하고, 왼쪽 포인터를 옮기면 합이 감소.
  // -> 어떤 값을 향해서 다가가는 케이스...

  nums.sort((a, b) => a - b);

  const outputs: number[][] = [];
  for (let i = 0; i < nums.length - 2; i++) {
    // 가장 작은 수: 기준 점으로 잡은 수가 0보다 크다면 애초에 0이 될 수 없음
    if (nums[i] > 0) break;

    // '중복 제거'. 같은 숫자가 나오면 이미 처리한 것이므로 넘어감
    // 배열이 이미 정렬되어 있기 때문에 이같은 처리가 가능
    // -> Map이나 Set을 도입하지 않아도 배열이 정렬되어 있다면 '같은 수는 연속하게 존재한다'는 점을 이용
    if (i > 0 && nums[i] === nums[i - 1]) continue;

    let left = i + 1;
    let right = nums.length - 1;

    const num = nums[i];
    while (left < right) {
      const sum = num + nums[left] + nums[right];

      if (sum === 0) {
        // Found the case!
        outputs.push([num, nums[left], nums[right]]);

        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;

        left++;
        right--;
      } else if (sum < 0) {
        left = left + 1;
      } else if (sum > 0) {
        right = right - 1;
      }
    }
  }

  return outputs;
};

console.log(threeSum([-1, 0, 1, 2, 2, -1, -1, -4]));