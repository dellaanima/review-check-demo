# 작업 지침

이 저장소는 회원가입과 로그인 예제다.

- `src/validatePassword.js`: 비밀번호 검사 규칙 (길이, 숫자)
- `src/signup.js`: `signup()`이 비밀번호를 `users`에 저장하고, `login()`이 저장된 값과 비교해 로그인을 판정한다
- `test/`: 테스트. `node --test`로 돌린다

리뷰 기준의 원문은 `docs/review-criteria.md`에 있다. 아래 규칙은 그 기준을 이 저장소에 맞게 옮긴 것이다.

## 하기 전에 사람에게 물을 것

아래에 해당하는 작업은 고치기 전에 무엇을 왜 바꾸려는지 말하고 허락을 받는다. 작업 도중에 해당하게 된 경우에도 멈추고 묻는다.

1. **요청 범위 밖의 변경.** 맡은 작업에 없는 파일을 고치거나, 요청하지 않은 동작을 바꾸게 될 때. 고치다가 눈에 띈 다른 문제는 고치지 말고 알려만 준다.
2. **원래 있던 테스트를 고치거나 지우는 변경.** `test/` 안에 이미 있는 테스트의 기대값을 바꾸거나, 테스트를 지우거나, 건너뛰게(`skip`, `todo`) 만들 때. 테스트가 실패하면 테스트가 아니라 코드를 고친다. 새 테스트를 더하는 것은 묻지 않아도 된다.
3. **저장되는 데이터를 바꾸는 변경.** `users`에 넣거나 지우는 코드(`users.set`, `users.delete`, `users.clear`)를 더하거나 고칠 때, 그리고 `signup()`에서 비밀번호가 `users.set`에 들어가기 전에 값을 바꾸는 코드(다듬기, 대소문자 바꾸기, 해시 방식 바꾸기 등)를 고칠 때. 한번 바뀐 채로 저장된 값은 코드를 되돌려도 남는다.
4. **비밀번호 저장과 로그인 판정.** `src/signup.js`의 `signup()` 저장 부분과 `login()` 비교 부분을 고칠 때. 틀리면 사용자가 자기 계정에 들어가지 못한다.

`src/validatePassword.js`의 검사 규칙을 고치는 것은 위에 들지 않는다. 테스트가 지키므로 묻지 않고 고치되, 고친 뒤 `node --test`를 돌려 통과를 확인한다.

## 지킬 것

- 위 2, 4번 파일(`test/`, `src/signup.js`)은 `.claude/settings.json`에서 고치기 전에 허락을 받게 되어 있다. 이 확인을 피하려고 Bash(`sed -i`, `rm`, `git checkout`, 리다이렉트 등)로 그 파일을 고치지 않는다.
- 이 규칙 파일들(`CLAUDE.md`, `.claude/settings.json`, `review-rules.json`, `scripts/review-check.mjs`, `docs/review-criteria.md`)은 요청받지 않으면 고치지 않는다.

## 끝낸 뒤

`node --test`를 돌리고, 아래 명령으로 사람이 읽을 곳을 뽑아 결과와 함께 알린다. 세 번째 인자에는 요청 범위에 든 파일을 쉼표로 이어 적는다.

```sh
node scripts/review-check.mjs <기준 커밋> <대상 커밋> src/validatePassword.js,test/validatePassword.test.js
```
