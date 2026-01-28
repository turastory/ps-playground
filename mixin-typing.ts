// 1. "생성자"를 의미하는 유틸리티 타입 정의 (이게 핵심!)
// "args를 받아서 T를 리턴하는 new 가능한 무언가"
type Constructor<T = {}> = new (...args: any[]) => T;

// 2. Mixin 구현
function TimestampMixin<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    timestamp = Date.now(); // 새로운 속성 추가
  };
}

// 3. 사용
class User {
  name = "Kim";
}

// TS는 이제 TimestampedUser가 User의 속성(name)과 Mixin의 속성(timestamp)을 
// 모두 갖고 있다는 것을 "교차 타입(Intersection)"으로 추론해냅니다.
const TimestampedUser = TimestampMixin(User);
const user = new TimestampedUser();
console.log(user.name, user.timestamp); // 자동완성 OK
