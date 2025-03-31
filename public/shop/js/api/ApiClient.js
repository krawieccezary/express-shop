export default class ApiClient {
  static get(url) {
    return fetch(url).then(response => response.json());
  }

  static post(url, data, csrfToken) {
    return fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Csrf-Token': csrfToken
      },
      body: JSON.stringify(data)
    }).then(response => response.json());
  }
}