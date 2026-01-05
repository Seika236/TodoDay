const getHtml = (link: string) => `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Добро пожаловать в TodoDay!</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f7f9fc;
            color: #333;
            line-height: 1.6;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }
        .header {
            background: #4a6fa5;
            color: white;
            padding: 30px 20px;
            text-align: center;
            font-size: 24px;
            font-weight: 600;
        }
        .content {
            padding: 30px;
        }
        .content h2 {
            color: #2c3e50;
            margin-top: 0;
        }
        .content p {
            font-size: 16px;
            color: #555;
        }
        .btn {
            display: inline-block;
            margin: 20px 0;
            padding: 12px 24px;
            background: #4a6fa5;
            color: white;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 500;
            font-size: 16px;
        }
        .footer {
            text-align: center;
            padding: 20px;
            font-size: 14px;
            color: #999;
            background: #f0f3f6;
            border-top: 1px solid #eee;
        }
        .footer a {
            color: #4a6fa5;
            text-decoration: none;
        }
    </style>
</head>
<body>
<div class="container">
    <div class="header">
        📅 Добро пожаловать в TodoDay!
    </div>
    <div class="content">
        <h2>Привет, друг!</h2>
        <p>Спасибо, что присоединился к <strong>TodoDay</strong> — твоему новому помощнику в порядке и продуктивности.</p>
        <p>Теперь ты можешь:</p>
        <ul>
            <li>Создавать задачи за пару кликов</li>
            <li>Расставлять приоритеты и сроки</li>
            <li>Никогда больше ничего не забывать</li>
        </ul>
        <br>
        <a href="${link}"
           style="padding: 10px; border-radius: 6px; background: #646cff; text-decoration: none; color: white">Начать использовать →</a>
        <p><small>Если кнопка не работает, перейдите по ссылке: <a href="${link}">${link}</a></small></p>
    </div>
    <div class="footer">
        <p>© 2025 TodoDay. Every day can be a happy day.</p>
<!--        <p><a href="https://tododay.app/unsubscribe">Отписаться</a> | <a href="https://tododay.app/help">Помощь</a></p>-->
    </div>
</div>
</body>
</html>`;

export default getHtml;
